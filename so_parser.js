/* ============================================================================
 * so_parser.js — libil2cpp.so / libunity.so binary decoders
 *
 * Ported from "FireHawk Panels - Bones & Offset Finder" into the Offset
 * Extractor tool. Fully client-side (FileReader / DataView / Blob):
 *
 *   - parseElf(file)                 : ELF32/ELF64 parser (PT_LOAD map, .rela.dyn)
 *   - decodeAdrpAdd / decodeArmv7    : InitBase PIC pair decoders
 *   - decodeWardrobeArmv7/Arm64      : Clothes (AvatarWardrobeData) TypeInfo slot
 *   - decodeUnityCamera(...)         : Projection Matrix / ViewMatrix from libunity.so
 *   - parseCalcNum / transformCalc   : Transform Calculator helpers
 *
 * All functions are exposed on the global `FHBinary` object.
 * ========================================================================== */

(function () {
    'use strict';

    function hexToDec(h) { const n = parseInt(h, 16); return isNaN(n) ? 0 : n; }

    function decToHex(n, pad) {
        let s = '0x' + (n >>> 0).toString(16).toUpperCase();
        if (pad) s = '0x' + (n >>> 0).toString(16).toUpperCase().padStart(pad, '0');
        return s;
    }

    /* ---------------- ARM decoders ---------------- */

    // ARM64: ADRP + ADD (immediate) pair -> absolute address
    function decodeAdrpAdd(pc, insn1, insn2) {
        if (((insn1 & 2667577344) >>> 0) !== 2415919104) return null;
        const immLo = (insn1 >>> 29) & 3;
        const immHi = (insn1 >>> 5) & 524287;
        let imm = (immHi << 2) | immLo;
        if (imm & 1048576) imm -= 2097152;
        const page = ((pc & ~4095) + imm * 4096) >>> 0;
        const rd = insn1 & 31;
        if (((insn2 & 4290772992) >>> 0) !== 4181721088) return null;
        // insn2 is an unsigned-offset LDR: the slot address is page + imm12*8
        const imm12 = (insn2 >>> 10) & 4095;
        const rn = (insn2 >>> 5) & 31;
        if (rd !== rn) return null;
        return (page + imm12 * 8) >>> 0;
    }

    // ARMv7: LDR literal + ADD pc -> absolute address
    function decodeArmv7(base, words) {
        if (!words || words.length < 4) return null;
        for (let i = 0; i < words.length - 1; i++) {
            const w1 = words[i], w2 = words[i + 1];
            if (((w1 >>> 24) & 15) === 5 && ((w1 >>> 16) & 15) === 15 && ((w1 >>> 20) & 1) === 1) {
                const up = (w1 >>> 23) & 1;
                const off = (w1 & 4095);
                const litAddr = base + i * 4 + 8 + (up ? off : -off);
                const idx = Math.floor((litAddr - base) / 4);
                if (idx >= 0 && idx < words.length) {
                    const lit = words[idx];
                    const rd = (w1 >>> 12) & 15;
                    if (((w2 >>> 24) & 15) === 7 && ((w2 >>> 16) & 15) === 15 && ((w2 & 15) === rd)) {
                        const res = (base + (i + 1) * 4 + 8 + lit) >>> 0;
                        if (res > 16777216) return res;
                    }
                }
            }
        }
        return null;
    }

    // Clothes (AvatarWardrobeData TypeInfo slot): locate the PIC
    // LDR+ADD pair in get_EffectForceShow() whose R0 result feeds the
    // following BL (il2cpp_runtime_class_init). The first PIC pair in
    // the prologue loads the init-flag byte, so the BL rule -- not
    // position -- identifies the TypeInfo slot (off_...). The ADD may
    // sit a few instructions after its LDR (e.g. MOV R4,R0 between),
    // and both register and immediate ADD encodings are accepted.
    function decodeWardrobeArmv7(base, words) {
        if (!words || words.length < 4) return null;
        let fallback = null;
        for (let i = 0; i < words.length - 1; i++) {
            const w1 = words[i];
            if (!(((w1 >>> 24) & 15) === 5 && ((w1 >>> 16) & 15) === 15 && ((w1 >>> 20) & 1) === 1)) continue;
            const rd = (w1 >>> 12) & 15;
            const up = (w1 >>> 23) & 1;
            const off = (w1 & 4095);
            const litAddr = base + i * 4 + 8 + (up ? off : -off);
            const idx = Math.floor((litAddr - base) / 4);
            if (idx < 0 || idx >= words.length) continue;
            const lit = words[idx];
            for (let j = i + 1; j <= Math.min(i + 5, words.length - 1); j++) {
                const w2 = words[j];
                const rn = (w2 >>> 16) & 15, rd2 = (w2 >>> 12) & 15, rm = w2 & 15;
                const opcode = (w2 >>> 21) & 15;
                const isAddPc = rn === 15 && rd2 === rd && (
                    (((w2 >>> 24) & 15) === 7 && rm === rd) ||                              // LDR Rd,[PC,Rd]
                    (opcode === 4 && ((((w2 >>> 25) & 1) === 0 && ((w2 >>> 4) & 255) === 0 && rm === rd) || // ADD Rd,PC,Rd (register)
                        (((w2 >>> 25) & 1) === 1 && (w2 & 4095) === 0))));                   // ADD Rd,PC,#0 (immediate)
                if (!isAddPc) continue;
                const res = (base + j * 4 + 8 + lit) >>> 0;
                if (res <= 16777216) continue;
                let isBL = false;
                for (let k = j + 1; k <= Math.min(j + 4, words.length - 1); k++) {
                    const wk = words[k];
                    if (((wk >>> 24) & 15) === 11 || ((wk & 0x0FFFFFF0) >>> 0) === 0x012FFF30) { isBL = true; break; } // BL/BLX imm or BLX reg
                }
                if (rd === 0 && isBL) return res;
                if (!fallback && rd === 0) fallback = res;
            }
        }
        return fallback;
    }

    // ARM64 form: ADRP + ADD/LDR pair in X0 feeding a following BL.
    function decodeWardrobeArm64(base, words) {
        if (!words || words.length < 2) return null;
        let fallback = null;
        for (let i = 0; i < words.length - 1; i++) {
            const w1 = words[i], w2 = words[i + 1];
            if (((w1 & 2667577344) >>> 0) !== 2415919104) continue;
            const rd = w1 & 31;
            let target = decodeAdrpAdd(base + i * 4, w1, w2); // ADRP + LDR form
            if (target === null && ((w2 & 0xFF800000) >>> 0) === 0x91000000) { // ADRP + ADD form
                const imm12 = (w2 >>> 10) & 4095;
                const sh = (w2 >>> 22) & 1;
                const rn = (w2 >>> 5) & 31;
                const rd2 = w2 & 31;
                if (rd === rn && rd === rd2) {
                    const immLo = (w1 >>> 29) & 3;
                    const immHi = (w1 >>> 5) & 524287;
                    let imm = (immHi << 2) | immLo;
                    if (imm & 1048576) imm -= 2097152;
                    const page = (((base + i * 4) & ~4095) + imm * 4096) >>> 0;
                    target = (page + (sh ? imm12 << 12 : imm12)) >>> 0;
                }
            }
            if (target === null || target <= 16777216) continue;
            let isBL = false;
            for (let k = i + 2; k <= Math.min(i + 4, words.length - 1); k++) {
                const wk = words[k];
                if (((wk & 0xFC000000) >>> 0) === 0x94000000 || ((wk & 0xFFFFFC1F) >>> 0) === 0xD63F0000) { isBL = true; break; } // BL or BLR
            }
            if (rd === 0 && isBL) return target;
            if (!fallback && rd === 0) fallback = target;
        }
        return fallback;
    }

    /* ---------------- ELF parser (libil2cpp.so / libunity.so) ---------------- */

    async function parseElf(file) {
        const headBuf = await file.slice(0, 4096).arrayBuffer();
        const hv = new DataView(headBuf);
        if (headBuf.byteLength < 16) throw new Error('File is too small to be an ELF binary');
        // ELF magic must be checked byte-wise: 7F 'E' 'L' 'F'.
        if (!(hv.getUint8(0) === 0x7F && hv.getUint8(1) === 0x45 && hv.getUint8(2) === 0x4C && hv.getUint8(3) === 0x46)) {
            throw new Error('Invalid ELF magic — is this really a .so file?');
        }

        const is64 = hv.getUint8(4) === 2;
        const le = hv.getUint8(5) === 1;
        const segments = [];
        let phoff = 0, phentsize = 0, phnum = 0;

        if (is64) {
            phoff = Number(hv.getBigUint64(32, le));
            phentsize = hv.getUint16(54, le);
            phnum = hv.getUint16(56, le);
        } else {
            phoff = hv.getUint32(28, le);
            phentsize = hv.getUint16(42, le);
            phnum = hv.getUint16(44, le);
        }
        if (!phentsize) phentsize = is64 ? 56 : 32;

        // Extended program-header count (PN_XNUM): real count is in
        // section header 0's sh_size when e_phnum == 0xFFFF.
        if (phnum === 0xFFFF) {
            try {
                if (is64) {
                    const shoff0 = Number(hv.getBigUint64(40, le));
                    const shentsize0 = hv.getUint16(58, le) || 64;
                    if (shoff0 > 0) {
                        const b0 = await file.slice(shoff0 + 32, shoff0 + 40).arrayBuffer();
                        phnum = Number(new DataView(b0).getBigUint64(0, le));
                    }
                } else {
                    const shoff0 = hv.getUint32(32, le);
                    if (shoff0 > 0) {
                        const b0 = await file.slice(shoff0 + 20, shoff0 + 24).arrayBuffer();
                        phnum = new DataView(b0).getUint32(0, le);
                    }
                }
            } catch (e) { /* keep 0xFFFF; loop below is bounds-guarded */ }
        }

        if (phoff < 0 || phoff >= file.size) throw new Error('Invalid ELF program header offset');

        let phBuf = headBuf, phView = hv;
        if (phoff + phnum * phentsize > 4096) {
            phBuf = await file.slice(phoff, phoff + phnum * phentsize).arrayBuffer();
            phView = new DataView(phBuf);
            phoff = 0;
        }

        for (let i = 0; i < phnum; i++) {
            const o = phoff + i * phentsize;
            if (o + 4 > phView.byteLength) break;
            if (phView.getUint32(o, le) === 1 && o + (is64 ? 40 : 20) <= phView.byteLength) { // PT_LOAD
                let off, vaddr, filesz, pflags = 5;
                if (is64) {
                    off = Number(phView.getBigUint64(o + 8, le));
                    vaddr = Number(phView.getBigUint64(o + 16, le));
                    filesz = Number(phView.getBigUint64(o + 32, le));
                    if (o + 8 <= phView.byteLength) pflags = phView.getUint32(o + 4, le);
                } else {
                    off = phView.getUint32(o + 4, le);
                    vaddr = phView.getUint32(o + 8, le);
                    filesz = phView.getUint32(o + 16, le);
                    if (o + 28 <= phView.byteLength) pflags = phView.getUint32(o + 24, le);
                }
                segments.push({ offset: off, vaddr: vaddr, filesz: filesz, flags: pflags });
            }
        }

        // .rela.dyn (64-bit only)
        let relaDyn = null;
        if (is64 && file.size > 64) {
            try {
                const shoff = Number(hv.getBigUint64(40, le));
                const shentsize = hv.getUint16(58, le);
                const shnum = hv.getUint16(60, le);
                const shstrndx = hv.getUint16(62, le);
                if (shoff > 0 && shentsize > 0 && shnum > 0) {
                    const shBuf = await file.slice(shoff, shoff + shnum * shentsize).arrayBuffer();
                    const shView = new DataView(shBuf);
                    const strTabOff = Number(shView.getBigUint64(shstrndx * shentsize + 24, le));
                    const strTabSize = Number(shView.getBigUint64(shstrndx * shentsize + 32, le));
                    const strBuf = await file.slice(strTabOff, strTabOff + strTabSize).arrayBuffer();
                    const strBytes = new Uint8Array(strBuf);
                    for (let i = 0; i < shnum; i++) {
                        const o = i * shentsize;
                        const nameOff = shView.getUint32(o, le);
                        const shOffset = Number(shView.getBigUint64(o + 24, le));
                        const shSize = Number(shView.getBigUint64(o + 32, le));
                        const shEnt = Number(shView.getBigUint64(o + 56, le)) || 24;
                        let name = '';
                        for (let j = nameOff; j < strBytes.length && strBytes[j] !== 0; j++) name += String.fromCharCode(strBytes[j]);
                        if (name === '.rela.dyn') {
                            relaDyn = { offset: shOffset, count: Math.floor(shSize / shEnt), entSize: shEnt };
                            break;
                        }
                    }
                }
            } catch (e) { console.warn('ELF rela parsing error:', e); }
        }

        return {
            is64: is64,
            segments: segments,
            relaDyn: relaDyn,
            file: file,
            vaddrToFileOffset: function (vaddr) {
                if (file && file.size && vaddr < file.size &&
                    (file.name.includes('start address') || segments.length <= 1 ||
                        (segments[0] && segments[0].offset === 0 && segments[0].vaddr === 0))) return vaddr;
                for (const s of segments) {
                    if (vaddr >= s.vaddr && vaddr < s.vaddr + s.filesz) return s.offset + (vaddr - s.vaddr);
                }
                return vaddr;
            },
            findRelocTarget: async function (target) {
                if (!is64 || !relaDyn) return null;
                let lo = 0, hi = relaDyn.count - 1;
                while (lo <= hi) {
                    const mid = Math.floor((lo + hi) / 2);
                    const buf = await file.slice(relaDyn.offset + mid * relaDyn.entSize, relaDyn.offset + (mid + 1) * relaDyn.entSize).arrayBuffer();
                    const dv = new DataView(buf);
                    const off = Number(dv.getBigUint64(0, true));
                    if (off === target) return Number(dv.getBigInt64(16, true));
                    if (off < target) lo = mid + 1; else hi = mid - 1;
                }
                return null;
            },
            readRawWords: async function (offset, count) {
                count = count || 16;
                const buf = await file.slice(offset, offset + count * 4).arrayBuffer();
                const dv = new DataView(buf);
                const out = [];
                for (let i = 0; i < count; i++) out.push(dv.getUint32(i * 4, true));
                return out;
            },
            readBytes: async function (offset, len) {
                len = len || 16;
                const buf = await file.slice(offset, offset + len).arrayBuffer();
                return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0').toUpperCase()).join(' ');
            }
        };
    }

    /* ---------------- InitBase / Clothes decode pipeline ---------------- */

    // Decodes the InitBase (GameFacade TypeInfo) slot from the
    // CurrentLocalPlayer() / GetLocalPlayerUserID() prologue of
    // libil2cpp.so. Returns { initBaseVAddr, initBaseFile, scriptPtr }.
    async function decodeInitBase(soElf, rvaHex) {
        const out = { initBaseVAddr: null, initBaseFile: null, scriptPtr: null };
        let initBaseFile = null, initBaseVaddr = null;
        try {
            if (soElf.is64) {
                const target = rvaHex ? parseInt(rvaHex, 16) : 119263500;
                const words = await soElf.readRawWords(target, 64);
                for (let i = 0; i < words.length - 1; i++) {
                    const addr = decodeAdrpAdd(target + i * 4, words[i], words[i + 1]);
                    if (addr && addr > 16777216) {
                        initBaseFile = decToHex(addr, 8);
                        initBaseVaddr = decToHex(addr, 8);
                        break;
                    }
                }
            } else {
                const target = rvaHex ? parseInt(rvaHex, 16) : 107051332;
                const foff = soElf.vaddrToFileOffset(target);
                const words = await soElf.readRawWords(foff, 256);
                const decoded = decodeArmv7(target, words);
                if (decoded && decoded > 16777216) {
                    initBaseFile = decToHex(soElf.vaddrToFileOffset(decoded));
                    initBaseVaddr = decToHex(decoded);
                }
            }
        } catch (e) { console.warn('Dynamic InitBase decode warning:', e); }

        let scriptPtr = null;
        if (initBaseFile) {
            try {
                if (soElf.is64 && initBaseVaddr && soElf.findRelocTarget) {
                    const rel = await soElf.findRelocTarget(parseInt(initBaseVaddr, 16));
                    if (rel && rel > 0) scriptPtr = decToHex(rel, 8);
                }
                if (!scriptPtr) {
                    const w = await soElf.readRawWords(parseInt(initBaseFile, 16), 1);
                    if (w && w.length && w[0] > 0) scriptPtr = decToHex(w[0]);
                }
            } catch (e) { console.warn('Dynamic GameFacade_Script read warning:', e); }
        }

        out.initBaseFile = initBaseFile;
        out.initBaseVAddr = initBaseVaddr;
        out.scriptPtr = scriptPtr;
        return out;
    }

    // Decodes the Clothes (AvatarWardrobeData TypeInfo) slot from the
    // get_EffectForceShow() prologue of libil2cpp.so.
    // Returns { addr, addrHex } or null when not found.
    async function decodeClothes(soElf, wardrobeRvaHex) {
        if (!wardrobeRvaHex) return null;
        try {
            const wTarget = parseInt(wardrobeRvaHex, 16);
            let clothesAddr = null;
            if (soElf.is64) {
                const words = await soElf.readRawWords(wTarget, 256);
                clothesAddr = decodeWardrobeArm64(wTarget, words);
            } else {
                const foff = soElf.vaddrToFileOffset(wTarget);
                const words = await soElf.readRawWords(foff, 1024);
                clothesAddr = decodeWardrobeArmv7(wTarget, words);
            }
            if (clothesAddr && clothesAddr > 16777216) {
                return { addr: clothesAddr, addrHex: decToHex(clothesAddr) };
            }
            if (!clothesAddr) console.warn('Clothes decode: no TypeInfo slot for wardrobe RVA ' + wardrobeRvaHex);
        } catch (e) { console.warn('Clothes decode warning:', e); }
        return null;
    }

    /* ---------------- libunity.so camera matrices ---------------- */

    // Decodes Camera Projection/View matrix offsets from libunity.so by
    // replicating the manual IDA chain:
    //   string "UnityEngine.Camera::get_worldToCameraMatrix_Injected"
    //   -> registration wrapper (2nd arg = callback|1)
    //   -> callback body direct BL/BLX helper
    //   -> helper returns a1 + X   (X found from ADD-immediate patterns)
    //   Projection = X + 64, ViewMatrix = X + 128
    function decodeUnityCamera(bytes, segments, is64, dbg) {
        const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
        const segs = segments || [];

        function u16o(o) { return (o >= 0 && o + 2 <= bytes.length) ? dv.getUint16(o, true) : -1; }
        function u32o(o) { return (o >= 0 && o + 4 <= bytes.length) ? dv.getUint32(o, true) : -1; }
        function off2va(off) { for (const s of segs) { if (off >= s.offset && off < s.offset + s.filesz) return s.vaddr + (off - s.offset); } return off; }
        function va2off(va) { for (const s of segs) { if (va >= s.vaddr && va < s.vaddr + s.filesz) return s.offset + (va - s.vaddr); } return -1; }

        const execSegs = segs.filter(s => s.flags === undefined || (s.flags & 1));
        const scanSegs = execSegs.length ? execSegs : segs;

        function inExec(va) { return scanSegs.some(s => va >= s.vaddr && va < s.vaddr + s.filesz); }
        function u16v(va) { return u16o(va2off(va)); }
        function u32v(va) { return u32o(va2off(va)); }
        function align4(x) { return x & ~3; }
        function log() { if (dbg) dbg.push(Array.prototype.slice.call(arguments).join(' ')); }

        // ---- 1) locate the icall registration string ----
        const needle = 'UnityEngine.Camera::get_worldToCameraMatrix_Injected';
        let strOff = -1;
        for (let i = 0; i + needle.length <= bytes.length; i++) {
            if (bytes[i] !== 0x55 || bytes[i + 1] !== 0x6E) continue; // 'Un'
            let ok = true;
            for (let j = 2; j < needle.length; j++) { if (bytes[i + j] !== needle.charCodeAt(j)) { ok = false; break; } }
            if (ok) { strOff = i; break; }
        }
        if (strOff < 0) { log('unity: string not found'); return null; }
        const strVa = off2va(strOff);
        log('unity: string VA 0x' + strVa.toString(16));

        return is64 ? decodeUnityArm64() : decodeUnityArmv7();

        /* ================= ARMv7 ================= */
        function decodeUnityArmv7() {
            function thumbLen(hw1) { const t = hw1 >> 11; return (t === 29 || t === 30 || t === 31) ? 4 : 2; }
            function imm12w(hw1, hw2) { return (((hw1 >> 10) & 1) << 11) | (((hw2 >> 12) & 7) << 8) | (hw2 & 0xFF); }

            function thumbLdrLit(va) {
                const hw1 = u16v(va); if (hw1 < 0) return null;
                if ((hw1 & 0xF800) === 0x4800) {
                    const pool = align4(va + 4) + (hw1 & 0xFF) * 4;
                    const delta = u32v(pool); if (delta < 0) return null;
                    return { rt: (hw1 >> 8) & 7, delta: delta, len: 2 };
                }
                if (hw1 === 0xF8DF || hw1 === 0xF85F) {
                    const hw2 = u16v(va + 2); if (hw2 < 0) return null;
                    const imm = hw2 & 0xFFF;
                    const pool = hw1 === 0xF8DF ? align4(va + 4) + imm : align4(va + 4) - imm;
                    const delta = u32v(pool); if (delta < 0) return null;
                    return { rt: (hw2 >> 12) & 15, delta: delta, len: 4 };
                }
                return null;
            }

            function thumbResolveDelta(vaLdr, lit) {
                let va = vaLdr + lit.len;
                for (let k = 0; k < 5; k++) {
                    const hw1 = u16v(va); if (hw1 < 0) return null;
                    const hw2 = u16v(va + 2);
                    if ((hw1 & 0xFF00) === 0x4400) { // ADDreg16 Rd,Rm
                        const rm = (hw1 >> 3) & 15, rd = (((hw1 >> 7) & 1) * 8) + (hw1 & 7);
                        if (rm === 15 && rd === lit.rt) return { value: (va + 4 + lit.delta) >>> 0, reg: rd, addVa: va };
                    } else if (hw2 >= 0 && (hw1 & 0xFFF0) === 0xFB00) { // ADD.W reg
                        const rn = hw1 & 15, rm = hw2 & 15, rd = (hw2 >> 8) & 15;
                        if (rd === lit.rt && ((rn === 15 && rm === lit.rt) || (rn === lit.rt && rm === 15)))
                            return { value: (va + 4 + lit.delta) >>> 0, reg: rd, addVa: va };
                    } else if (hw2 >= 0 && ((hw1 & 0xFBF0) === 0xF100 || (hw1 & 0xFBF0) === 0xF1A0) && (hw1 & 0xF) === lit.rt && ((hw2 >> 8) & 15) === lit.rt) {
                        const base = align4(va + 4) + lit.delta, imm = imm12w(hw1, hw2);
                        const value = ((hw1 & 0xFBF0) === 0xF100 ? base + imm : base - imm) >>> 0;
                        return { value: value, reg: lit.rt, addVa: va };
                    }
                    va += thumbLen(hw1);
                }
                return null;
            }

            function findThumbXref(target) {
                for (const s of scanSegs) {
                    const end = s.vaddr + s.filesz;
                    for (let va = s.vaddr; va < end - 2; va += 2) {
                        const lit = thumbLdrLit(va); if (!lit) continue;
                        const r = thumbResolveDelta(va, lit);
                        if (r && r.value === target) return { ldrVa: va, reg: r.reg };
                    }
                }
                return null;
            }

            function armLdrLit(va) {
                const w = u32v(va); if (w < 0) return null;
                if (((w >> 20) & 0xEF) !== 0x51) return null;
                if (((w >> 16) & 15) !== 15) return null;
                const up = (w >> 23) & 1, imm = w & 0xFFF;
                const pool = va + 8 + (up ? imm : -imm);
                const delta = u32v(pool); if (delta < 0) return null;
                return { rt: (w >> 12) & 15, delta: delta };
            }

            function armResolveDelta(vaLdr, lit) {
                for (let k = 1; k <= 3; k++) {
                    const va = vaLdr + k * 4, w2 = u32v(va); if (w2 < 0) return null;
                    if (((w2 >> 25) & 1) === 0 && ((w2 >> 21) & 15) === 4 && ((w2 >> 16) & 15) === 15 && (w2 & 15) === lit.rt)
                        return { value: (va + 8 + lit.delta) >>> 0, reg: (w2 >> 12) & 15, addVa: va };
                }
                return null;
            }

            function findArmXref(target) {
                for (const s of scanSegs) {
                    const end = s.vaddr + s.filesz;
                    for (let va = s.vaddr; va < end - 4; va += 4) {
                        const lit = armLdrLit(va); if (!lit) continue;
                        const r = armResolveDelta(va, lit);
                        if (r && r.value === target) return { ldrVa: va, reg: r.reg };
                    }
                }
                return null;
            }

            function wrapperCallback(xrefLdrVa, armMode) {
                for (let d = 0; d < 0x48; d += armMode ? 4 : 2) {
                    const va = xrefLdrVa + d;
                    const lit = armMode ? armLdrLit(va) : thumbLdrLit(va); if (!lit) continue;
                    const r = armMode ? armResolveDelta(va, lit) : thumbResolveDelta(va, lit); if (!r) continue;
                    if (r.value === strVa) continue;
                    const cb = r.value & ~1;
                    if (cb !== strVa && inExec(cb)) { log('unity: callback 0x' + cb.toString(16) + ' (raw 0x' + r.value.toString(16) + ')'); return cb; }
                }
                return -1;
            }

            function thumbCalls(cbVa, maxBytes) {
                const out = []; let va = cbVa; const end = cbVa + maxBytes;
                let seenEpi = false;
                while (va < end) {
                    const hw1 = u16v(va); if (hw1 < 0) break;
                    const hw2p = u16v(va + 2);
                    if (seenEpi) {
                        const isPro = (hw1 === 0xE92D && hw2p >= 0 && (hw2p & 0x4000)) || ((hw1 & 0xFE00) === 0xB400 && (hw1 & 0x100));
                        if (isPro) break;
                    }
                    if (hw1 === 0x4770 || (hw1 & 0xFF00) === 0xBD00 || (hw1 === 0xE8BD && hw2p >= 0 && (hw2p & 0x8000))) seenEpi = true;
                    if ((hw1 & 0xF800) === 0xF000) {
                        const hw2 = u16v(va + 2);
                        if (hw2 >= 0) {
                            const cls = hw2 & 0xD000; // 0xD000=BL(Thumb), 0xC000=BLX(ARM), 0x9000=B.W
                            if (cls === 0xD000 || cls === 0xC000) {
                                const S = (hw1 >> 10) & 1, imm10 = hw1 & 0x3FF;
                                const J1 = (hw2 >> 13) & 1, J2 = (hw2 >> 11) & 1;
                                const I1 = (J1 ^ S) ^ 1, I2 = (J2 ^ S) ^ 1;
                                let imm = (S << 24) | (I1 << 23) | (I2 << 22) | (imm10 << 12) | ((hw2 & 0x7FF) << 1);
                                if (S) imm -= (1 << 25);
                                let tgt = (va + 4 + imm) >>> 0;
                                if (cls === 0xC000) tgt &= ~3;
                                out.push({ va: va, kind: cls === 0xD000 ? 'BL' : 'BLX', target: tgt & ~1 });
                            }
                        }
                        va += 4;
                    } else va += 2;
                }
                return out;
            }

            function armCalls(cbVa, maxBytes) {
                const out = [];
                for (let va = cbVa; va < cbVa + maxBytes; va += 4) {
                    const w = u32v(va); if (w < 0) break;
                    if (((w >> 28) & 15) === 14 && ((w >> 24) & 15) === 11) {
                        let imm = w & 0xFFFFFF; if (imm & 0x800000) imm -= 0x1000000;
                        out.push({ va: va, kind: 'BL', target: (va + 8 + (imm << 2)) >>> 0 });
                    }
                }
                return out;
            }

            function armImmVal(w) {
                const imm8 = w & 0xFF, rot = ((w >> 8) & 15) * 2;
                return rot ? (((imm8 >>> rot) | (imm8 << (32 - rot))) >>> 0) : imm8;
            }

            function analyzeHelperArm(va) {
                const a1cands = new Set([0]);
                for (let i = 0; i < 12; i++) {
                    const w = u32v(va + i * 4); if (w < 0) break;
                    if (((w >> 21) & 15) === 13 && ((w >> 25) & 7) === 0 && ((w >> 16) & 15) === 0 && ((w >> 4) & 0xFF) === 0 && (w & 15) === 0) {
                        const rd = (w >> 12) & 15; if (rd !== 0) a1cands.add(rd);
                    }
                }
                let best = null;
                for (const a1reg of a1cands) {
                    const counts = new Map(), retHit = new Set(); let guard = 0;
                    for (let off = 0; off < 0x240; off += 4) {
                        const w = u32v(va + off); if (w < 0) break;
                        const rn16 = (w >> 16) & 15;
                        if (((w >> 26) & 3) === 1 && ((w >> 25) & 1) === 0 && ((w >> 22) & 1) === 1 && ((w >> 20) & 1) === 1 && (rn16 === a1reg || rn16 === 0)) {
                            if ((w & 0xFFF) > 0x100) guard++;
                        }
                        if (((w >> 25) & 1) === 1 && ((w >> 21) & 15) === 4 && rn16 === a1reg) {
                            const imm = armImmVal(w), rd = (w >> 12) & 15;
                            if (imm >= 8 && imm <= 4096 && (imm & 3) === 0) {
                                counts.set(imm, (counts.get(imm) || 0) + 1);
                                if (rd === 0) retHit.add(imm);
                            }
                        }
                        if ((w & 0x0FFFFFFF) === 0x012FFF1E) break;
                        if (((w >> 20) & 0xFF) === 0x8B && rn16 === 13 && (w & 0x8000)) break;
                    }
                    log('unity: helperArm 0x' + va.toString(16) + ' a1reg=' + a1reg + ' counts=' + JSON.stringify(Array.from(counts)) + ' ret=' + JSON.stringify(Array.from(retHit)) + ' guard=' + guard);
                    for (const entry of counts) {
                        const imm = entry[0], c = entry[1];
                        const score = c * 10 + (retHit.has(imm) ? 6 : 0) + guard * 2;
                        if (!best || score > best.score) best = { imm: imm, score: score, count: c, a1reg: a1reg, guard: guard };
                    }
                }
                return best;
            }

            function analyzeHelperThumb(va) {
                const a1cands = new Set([0]);
                let v0 = va;
                for (let i = 0; i < 12; i++) {
                    const hw = u16v(v0); if (hw < 0) break;
                    if ((hw & 0xFF00) === 0x4600) {
                        const rm = (hw >> 3) & 15, rd = (((hw >> 7) & 1) * 8) + (hw & 7);
                        if (rm === 0 && rd !== 0) a1cands.add(rd);
                    }
                    v0 += thumbLen(hw);
                }
                let best = null;
                for (const a1reg of a1cands) {
                    const counts = new Map(), retHit = new Set(); let guard = 0;
                    let v = va; const end = va + 0x240;
                    while (v < end) {
                        const hw1 = u16v(v); if (hw1 < 0) break;
                        const hw2 = u16v(v + 2);
                        const is32b = thumbLen(hw1) === 4;
                        if (is32b && hw2 >= 0) {
                            if ((hw1 & 0xFBF0) === 0xF100 || (hw1 & 0xFBF0) === 0xF110) {
                                if ((hw1 & 15) === a1reg) {
                                    const imm = imm12w(hw1, hw2), rd = (hw2 >> 8) & 15;
                                    if (imm >= 8 && imm <= 4096 && (imm & 3) === 0) {
                                        counts.set(imm, (counts.get(imm) || 0) + 1);
                                        if (rd === 0) retHit.add(imm);
                                    }
                                }
                            }
                            if ((hw1 & 0xFFF0) === 0xF890) {
                                const rn = hw1 & 15;
                                if ((rn === a1reg || rn === 0) && (hw2 & 0xFFF) > 0x100) guard++;
                            }
                            if (hw1 === 0xE8BD && (hw2 & 0x8000)) break;
                        } else {
                            if ((hw1 & 0xF800) === 0x3000) {
                                const rd = (hw1 >> 8) & 7, imm = hw1 & 0xFF;
                                if (rd === a1reg && imm >= 8 && (imm & 3) === 0) {
                                    counts.set(imm, (counts.get(imm) || 0) + 1);
                                    if (rd === 0) retHit.add(imm);
                                }
                            }
                            if (hw1 === 0x4770) break;
                            if ((hw1 & 0xFF00) === 0xBD00) break;
                        }
                        v += thumbLen(hw1);
                    }
                    for (const entry of counts) {
                        const imm = entry[0], c = entry[1];
                        const score = c * 10 + (retHit.has(imm) ? 6 : 0) + guard * 2;
                        if (!best || score > best.score) best = { imm: imm, score: score, count: c, a1reg: a1reg, guard: guard };
                    }
                }
                return best;
            }

            function tryChain(cbVa, armCb) {
                const calls = armCb ? armCalls(cbVa, 0x800) : thumbCalls(cbVa, 0x800);
                let best = null;
                const seen = new Set();
                for (const c of calls) {
                    if (!inExec(c.target) || seen.has(c.target)) continue;
                    seen.add(c.target);
                    const h = c.kind === 'BLX' ? analyzeHelperArm(c.target) : analyzeHelperThumb(c.target);
                    log('unity: cb call 0x' + c.va.toString(16) + ' ' + c.kind + ' -> 0x' + c.target.toString(16) + ' helper=' + (h ? ('imm=0x' + h.imm.toString(16) + ' score=' + h.score + ' count=' + h.count) : 'none'));
                    if (h && (!best || h.score > best.score)) best = { imm: h.imm, score: h.score, helperVa: c.target };
                }
                return best && best.score >= 16 ? best : null;
            }

            // Thumb path first (the usual Unity layout), then ARM fallback.
            let xref = findThumbXref(strVa), cbVa = xref ? wrapperCallback(xref.ldrVa, false) : -1;
            let best = cbVa > 0 ? tryChain(cbVa, false) : null;
            if (!best) {
                xref = findArmXref(strVa);
                cbVa = xref ? wrapperCallback(xref.ldrVa, true) : -1;
                best = cbVa > 0 ? tryChain(cbVa, true) : null;
            }
            if (!best) { log('unity: ARMv7 chain failed'); return null; }
            log('unity: helper 0x' + best.helperVa.toString(16) + ' X=0x' + best.imm.toString(16));
            return { x: best.imm, proj: best.imm + 64, view: best.imm + 128, strVa: strVa, cbVa: cbVa, helperVa: best.helperVa };
        }

        /* ================= ARM64 (best effort) ================= */
        function decodeUnityArm64() {
            function adrpAddValue(va, w) {
                if (((w >> 24) & 0x1F) !== 16) return null;
                if (((w >> 31) & 1) !== 1) return null;
                const rd = w & 31;
                let imm = (((w >> 3) & 0x1FFFFC) | ((w >> 29) & 3)) << 12;
                if (imm & (1 << 32)) imm -= (1 << 33);
                const page = ((va & ~0xFFF) + imm) >>> 0;
                let v = va + 4;
                for (let k = 0; k < 4; k++) {
                    const w2 = u32v(v); if (w2 < 0) return null;
                    if (((w2 >> 23) & 0x1FF) === 0x122 || ((w2 >> 23) & 0x1FF) === 0x022) {
                        if (((w2 >> 5) & 31) === rd) {
                            let io = (w2 >> 10) & 0xFFF; if ((w2 >> 22) & 1) io <<= 12;
                            return { value: (page + io) >>> 0, reg: w2 & 31, addVa: v };
                        }
                    }
                    v += 4;
                }
                return null;
            }

            function findXref64(target) {
                for (const s of scanSegs) {
                    const end = s.vaddr + s.filesz;
                    for (let va = s.vaddr; va < end - 4; va += 4) {
                        const w = u32v(va); if (w < 0) continue;
                        if (((w >> 31) & 1) !== 1 || ((w >> 24) & 0x1F) !== 16) continue;
                        const r = adrpAddValue(va, w);
                        if (r && r.value === target) return { ldrVa: va, reg: r.reg };
                    }
                }
                return null;
            }

            const xref = findXref64(strVa);
            if (!xref) { log('unity64: xref not found'); return null; }

            let cbVa = -1;
            for (let va = xref.ldrVa; va < xref.ldrVa + 0x40; va += 4) {
                const w = u32v(va); if (w < 0) continue;
                if (((w >> 31) & 1) !== 1 || ((w >> 24) & 0x1F) !== 16) continue;
                const r = adrpAddValue(va, w);
                if (r && r.value !== strVa && inExec(r.value)) { cbVa = r.value; break; }
            }
            if (cbVa < 0) { log('unity64: callback not found'); return null; }
            log('unity64: callback 0x' + cbVa.toString(16));

            let best = null;
            const seen = new Set();
            for (let va = cbVa; va < cbVa + 0x800; va += 4) {
                const w = u32v(va); if (w < 0) break;
                if (((w >> 26) & 0x3F) !== 0x25) continue; // BL
                let imm = w & 0x3FFFFFF; if (imm & 0x2000000) imm -= 0x4000000;
                const tgt = (va + (imm << 2)) >>> 0;
                if (!inExec(tgt) || seen.has(tgt)) continue;
                seen.add(tgt);
                const counts = new Map(); let retImm = -1;
                for (let hv = tgt; hv < tgt + 0x240; hv += 4) {
                    const hw = u32v(hv); if (hw < 0) break;
                    if (hw === 0xD65F03C0) { if (retImm < 0) retImm = 0; break; }
                    if (((hw >> 23) & 0x1FF) === 0x122 || ((hw >> 23) & 0x1FF) === 0x022) {
                        const rn = (hw >> 5) & 31, rd = hw & 31;
                        let io = (hw >> 10) & 0xFFF; if ((hw >> 22) & 1) io <<= 12;
                        if ((rn === 0 || (rn >= 19 && rn <= 28)) && io >= 8 && io <= 8192 && (io & 3) === 0) {
                            counts.set(io, (counts.get(io) || 0) + 1);
                            if (rd === 0) retImm = io;
                        }
                    }
                }
                for (const entry of counts) {
                    const imm = entry[0], c = entry[1];
                    const score = c * 10 + (retImm === imm ? 6 : 0);
                    log('unity64: helper 0x' + tgt.toString(16) + ' imm=0x' + imm.toString(16) + ' score=' + score);
                    if (!best || score > best.score) best = { imm: imm, score: score, helperVa: tgt };
                }
            }
            if (!best || best.score < 16) { log('unity64: chain failed'); return null; }
            return { x: best.imm, proj: best.imm + 64, view: best.imm + 128, strVa: strVa, cbVa: cbVa, helperVa: best.helperVa };
        }
    }

    /* ---------------- dump.cs RVA anchors ---------------- */

    // Single-pass scan of a dump.cs text for the two method RVAs the
    // binary decoders need:
    //   initBaseRva  - GameFacade CurrentLocalPlayer() / GetLocalPlayerUserID()
    //   wardrobeRva  - AvatarWardrobeData.get_EffectForceShow()
    function extractBinaryRvas(content) {
        const out = { initBaseRva: null, wardrobeRva: null };
        if (!content) return out;
        const rvaRe = /RVA:\s*(0x[0-9A-Fa-f]+)/;
        let lastRva = null, curClass = '';
        let pos = 0, len = content.length;
        while (pos < len) {
            let nl = content.indexOf('\n', pos); if (nl < 0) nl = len;
            const s = content.slice(pos, nl).trim();
            pos = nl + 1;
            if (!s) continue;
            if (/^(public|internal|private|protected)\s/.test(s) && s.includes(' class ') && !s.startsWith('//')) {
                curClass = s.split('{')[0];
            }
            if (s.includes('RVA:')) { const m = s.match(rvaRe); if (m) lastRva = m[1]; }
            if (lastRva && !s.startsWith('//')) {
                if (!out.initBaseRva && s.includes('CurrentLocalPlayer(') &&
                    (curClass.includes('GameFacade') || curClass.includes('class Global'))) {
                    out.initBaseRva = lastRva;
                }
                if (!out.initBaseRva && s.includes('GetLocalPlayerUserID(')) {
                    out.initBaseRva = lastRva;
                }
                if (!out.wardrobeRva && s.includes('get_EffectForceShow(') &&
                    (curClass.includes('AvatarWardrobeData') || !curClass)) {
                    out.wardrobeRva = lastRva;
                }
            }
            if (out.initBaseRva && out.wardrobeRva) break;
        }
        // Fallbacks: accept the distinctive method names in any class.
        if (!out.wardrobeRva || !out.initBaseRva) {
            let pos2 = 0, last2 = null;
            const clsLine = /RVA:\s*(0x[0-9A-Fa-f]+)/;
            while (pos2 < len) {
                let nl = content.indexOf('\n', pos2); if (nl < 0) nl = len;
                const s = content.slice(pos2, nl).trim();
                pos2 = nl + 1;
                if (s.includes('RVA:')) { const m = s.match(clsLine); if (m) last2 = m[1]; }
                if (last2 && !s.startsWith('//')) {
                    if (!out.initBaseRva && s.includes('CurrentLocalPlayer(')) out.initBaseRva = last2;
                    if (!out.wardrobeRva && s.includes('get_EffectForceShow(')) out.wardrobeRva = last2;
                }
                if (out.initBaseRva && out.wardrobeRva) break;
            }
        }
        return out;
    }

    /* ---------------- Transform Calculator ---------------- */

    function parseCalcNum(s) {
        if (s == null) return NaN;
        s = String(s).trim();
        while (/^0x0x/i.test(s)) s = s.slice(2);
        if (!s) return NaN;
        if (/^0x[0-9a-fA-F]+$/.test(s)) return parseInt(s, 16);
        if (/^[0-9a-fA-F]+$/.test(s) && /[a-fA-F]/.test(s)) return parseInt(s, 16);
        if (/^-?\d+$/.test(s)) return parseInt(s, 10);
        return NaN;
    }

    // Result = X + trunc((Y - Z) / 2)  (same formula as FireHawk Panels)
    function transformCalc(xStr, yStr, zStr) {
        const X = parseCalcNum(xStr), Y = parseCalcNum(yStr), Z = parseCalcNum(zStr);
        if (isNaN(X) || isNaN(Y) || isNaN(Z)) return null;
        const r = X + Math.trunc((Y - Z) / 2);
        return { dec: r, hex: decToHex(r) };
    }

    /* ---------------- exports ---------------- */

    window.FHBinary = {
        hexToDec: hexToDec,
        decToHex: decToHex,
        decodeAdrpAdd: decodeAdrpAdd,
        decodeArmv7: decodeArmv7,
        decodeWardrobeArmv7: decodeWardrobeArmv7,
        decodeWardrobeArm64: decodeWardrobeArm64,
        parseElf: parseElf,
        decodeInitBase: decodeInitBase,
        decodeClothes: decodeClothes,
        decodeUnityCamera: decodeUnityCamera,
        extractBinaryRvas: extractBinaryRvas,
        parseCalcNum: parseCalcNum,
        transformCalc: transformCalc
    };

})();
