function getClothGuide() {
    return `#####################################################################################################
#####################################################################################################
#                                                                                                   #
#                                                                                                   #
#                                                                                                   #
#                         Find Clothes Changer Offset From IL2CPP in IDA PRO                        #
#                                                                                                   #
#                                                                                                   #
#                                                                                                   #
#####################################################################################################
#####################################################################################################




public class AvatarWardrobeData : CSVBaseData, IComparable<AvatarWardrobeData>, IGetId //

find this Line : 

public bool get_EffectForceShow() { }


In my case offset of this function :

// RVA: 0x4BCB680 Offset: 0x4BCB680 VA: 0xB934B680
public bool get_EffectForceShow() { } 


In IDA PRO dumped libil2cpp Go To Address : 0x4BCB680

Then select on address and press F5 to see inside the function : 

--------------------------------------------------------------

int __fastcall sub_4BCB680(int a1)
{
  int v2; // r5
  int v4; // r0
  int v5; // r4
  int v6; // r5
  int v7; // r4

  if ( !byte_ADEA308 )
  {
    sub_34D6F04(off_A987F88);
    byte_ADEA308 = 1;
  }
  if ( sub_34D70F4(6988, 0) )
  {
    v2 = sub_34D7104(6988, 0);
    if ( !v2 )
      sub_34D6F74();
    return sub_34D71B8(v2, a1, 0);
  }
  else
  {
    v4 = sub_34D7144(*(_DWORD *)off_A987F88);
    v5 = *(unsigned __int16 *)(a1 + 26);
    v6 = v4;
    if ( !v4 )
      sub_34D6F74();
    v7 = sub_34E9144(v6, v5, 0);
    if ( !v7 )
      sub_34D6F74();
    return *(unsigned __int8 *)(v7 + 64);
  }
}

-----------------------------------------------------------------


See in this function :

-> sub_34D6F04(off_A987F88);

-> v4 = sub_34D7144(*(_DWORD *)off_A987F88);

=====> OFFSET OF ClothChanger.cs is : A987F88


--------------------------------------------------------

THIS IS VERY RARE OFFSET Because no one provide it in Discord or YT :

------------------------------------------------------------

Suppose You Could Not Find Offset for it :

Then Go in class 

public class AvatarWardrobeData : CSVBaseData, IComparable<AvatarWardrobeData>, IGetId //


Then can try other functions like :

// RVA: 0x4BCA9AC Offset: 0x4BCA9AC VA: 0xB934A9AC
public ResourceID get_EffectID_3P_M() { }


See Below Function : 


int __fastcall sub_4BCA9AC(int a1)
{
  int v2; // r5
  int v4; // r0
  int v5; // r6
  int v6; // r5
  int v7; // r5
  int *v8; // r6
  int v9; // r5
  int v10; // r0

  if ( !byte_ADEA2FA )
  {
    sub_34D6F04(off_A986D5C);
    sub_34D6F04(off_A987F88); -> off_A987F88 (offset)
    byte_ADEA2FA = 1;
  }
  if ( sub_34D70F4(2842, 0) )
  {
    v2 = sub_34D7104(2842, 0);
    if ( !v2 )
      sub_34D6F74();
    return sub_34E0650(v2, a1, 0);
  }
  else
  {
    v4 = sub_34D7144(*(_DWORD *)off_A987F88); -> off_A987F88 (offset) 
    v5 = *(unsigned __int16 *)(a1 + 24);
    v6 = v4;
    if ( !v4 )
      sub_34D6F74();
    v7 = sub_34E9140(v6, v5, 0);
    if ( !v7 )
      sub_34D6F74();
    v8 = (int *)off_A986D5C;
    v9 = *(_DWORD *)(v7 + 12);
    v10 = *(_DWORD *)off_A986D5C;
    if ( !*(_DWORD *)(*(_DWORD *)off_A986D5C + 116) )
    {
      sub_34D6EA4();
      v10 = *v8;
    }
    if ( sub_34D79C4(v9, **(_DWORD **)(v10 + 92), 0) && !sub_4BCAAE8(a1) )
      return sub_4BCABB4(a1);
    else
      return v9;
  }
}

================================================================================
📌 SUMMARY - CLOTH OFFSET
================================================================================

The cloth changer offset is: off_A987F88

This offset is used in:
1. AvatarWardrobeData.get_EffectForceShow()
2. AvatarWardrobeData.get_EffectID_3P_M()

Both functions reference off_A987F88 as the main offset.

================================================================================
🔴 IMPORTANT NOTES:
================================================================================

1. This is a RARE offset not commonly shared
2. The offset may vary between game versions
3. Use IDA Pro's F5 to view pseudo-code
4. Look for off_ references in the functions
5. The offset A987F88 is the TypeInfo for AvatarWardrobeData

================================================================================
📌 HOW TO USE THIS GUIDE:
================================================================================

1. Open your libil2cpp.so in IDA Pro
2. Search for the AvatarWardrobeData class in dump.cs
3. Find the get_EffectForceShow() method
4. Note its RVA offset
5. Jump to that address in IDA Pro
6. Press F5 to view pseudo-code
7. Look for off_A987F88 in the code
8. This is your cloth changer offset!

================================================================================
                    END OF CLOTH OFFSET GUIDE
================================================================================`;
}
            // ============ InitBase Guide Content ============
function getInitBaseGuide() {
    return `================================================================================
                    🎯 INITBASE OFFSET FINDING GUIDE 🎯
================================================================================

📌 FINDING INITBASE OFFSET IN DUMP.cs AND IDA PRO:

================================================================================
STEP 1: FIND THE FUNCTION IN DUMP.CS
================================================================================

Search in dump.cs for: 'public static ulong GetLocalPlayerUserID() { }'

You will find:

// RVA: 0x65091C0 Offset: 0x65091C0 VA: 0x9EE091C0
public static ulong GetLocalPlayerUserID() { }

================================================================================
STEP 2: GO TO IDA PRO
================================================================================

Copy the offset: 0x65091C0

Jump to this address in IDA Pro.
Click on the address and press F5 to see pseudo-code.

================================================================================
STEP 3: PSEUDO-CODE ANALYSIS
================================================================================

int sub_65091C0()
{
  int v0; // r4
  __int64 v1; // r0
  int *v2; // r4
  int v3; // r0

  if ( !byte_ADF37FF )
  {
    sub_54AAF38(off_A988FDC); → initbase_Offset
    byte_ADF37FF = 1;
  }
  if ( sub_7DB6B6C(663, 0) )
  {
    v0 = sub_7DB6C3C(663, 0);
    if ( !v0 )
      sub_54AAEE8();
    LODWORD(v1) = sub_798B7B8(v0, 0);
  }
  else
  {
    v2 = (int *)off_A988FDC;  → initbase_Offset
    v3 = *(_DWORD *)off_A988FDC;  → initbase_Offset
    if ( !*(_DWORD *)(*(_DWORD *)off_A988FDC + 116) )  → initbase_Offset
    {
      sub_54AB068();
      v3 = *v2;
    }
    return *(_QWORD *)(*(_DWORD *)(v3 + 92) + 48);
  }
  return v1;
}

================================================================================
🎯 THE INITBASE OFFSET
================================================================================

The InitBase offset is: off_A988FDC

This is used in:
1. GetLocalPlayerUserID() function
2. Multiple sub_54AAF38 calls
3. The base address for the game

================================================================================
📌 HOW TO FIND IT IN OTHER VERSIONS:
================================================================================

1. Open your dump.cs file
2. Search for "GetLocalPlayerUserID"
3. Note the RVA offset (e.g., 0x65091C0)
4. Open libil2cpp.so in IDA Pro
5. Jump to that RVA address
6. Press F5 to view pseudo-code
7. Look for "off_" references in the code
8. The first off_ is usually the InitBase offset

================================================================================
🔴 IMPORTANT NOTES:
================================================================================

1. The InitBase offset is crucial for memory manipulation
2. It's used as the base address for many game functions
3. The offset may vary between game versions
4. Always verify with your specific dump.cs file
5. Use IDA Pro's F5 (Hex-Rays decompiler) to view pseudo-code

================================================================================
✅ EXAMPLE - HOW TO USE IN CODE:
================================================================================

// In your offsets.cs
internal static class Offsets
{
    internal static uint InitBase = 0xA988FDC;  // ← From this guide
    internal static uint StaticClass = 0x5C;
    // ... other offsets
}

// In your memory reading code
ulong baseAddress = ReadMemory<ulong>(InitBase + 0x48);

================================================================================
📌 SUMMARY - KEY POINTS:
================================================================================

1. Find GetLocalPlayerUserID in dump.cs
2. Copy its RVA offset
3. Jump to that address in IDA Pro
4. Look for off_ references
5. The first off_ is the InitBase offset
6. Add it to your offsets.cs

================================================================================
                    END OF INITBASE FINDER GUIDE
================================================================================`;
}
 // ============ Anti-Cheat Guide Content ============
function getAntiHackGuide() {
    return `================================================================================
                    🛡️ ANTI-CHEAT OFFSET FINDING GUIDE 🛡️
================================================================================

📌 FINDING METHODE OF ANTICHEATS IN DUMP.cs AND IDA PRO:

================================================================================
STEP 1: FIND ANTI-CHEAT CLASSES IN DUMP.CS
================================================================================

In dump.cs search for: '// Namespace: ffantihack'

You will find 2 classes:

┌─────────────────────────────────────────────────────────────────────────────┐
│  // Namespace: ffantihack                                                  │
│  public class MFHPGMELLCC // TypeDefIndex: 1568                           │
│                                                                           │
│  // Namespace: ffantihack                                                  │
│  public static class PCNABJAFBDO // TypeDefIndex: 1570                   │
└─────────────────────────────────────────────────────────────────────────────┘

================================================================================
STEP 2: FIND OFFSETS FROM IDA PRO
================================================================================

A) MFHPGMELLCC CLASS:

Open MFHPGMELLCC in dump.cs and copy second method offset:

    // Methods
    // RVA: 0x254F764 Offset: 0x254F764 VA: 0xB6CCF764
    public static bool EBCGNOGCKNA(string AKKPPLHOCPL, Dictionary<string, string> PMMDAKFBFBP) { }

    // RVA: 0x254F8E0 Offset: 0x254F8E0 VA: 0xB6CCF8E0  ← 2nd Method
    public static void JDEDBONDHKF(string BCNPICAHGFE, bool OIGDJKJDKMA) { }

Copy 0x254F8E0 and jump to this address in IDA Pro.
Click on the address and press F5 to see pseudo-code.

PSEUDO-CODE FOR 2ND METHOD (sub_254F8E0):
─────────────────────────────────────────
int __fastcall sub_254F8E0(int a1, int a2)
{
  int v4; // r6
  int result; // r0
  int *v6; // r5
  int v7; // r0
  int v8; // r0
  int v9; // r0
  int v10; // r1

  if ( !byte_ADDCBA1 )
  {
    sub_24BAE30(off_A9A02B8); → off_A9A02B8
    sub_24BAE30(off_A9A02BC);
    byte_ADDCBA1 = 1;
  }
  if ( sub_24C0F90(1, 0) )
  {
    v4 = sub_24C0FA0(1, 0);
    if ( !v4 )
      sub_24BAE90(0);
    return sub_24C1B6C(v4, a1, a2, 0);
  }
  else
  {
    v6 = (int *)off_A9A02B8; → off_A9A02B8
    v7 = *(_DWORD *)off_A9A02B8;
    if ( !*(_DWORD *)(*(_DWORD *)off_A9A02B8 + 116) )
    {
      sub_24BAE40();
      v7 = *v6;
    }
    result = **(unsigned __int8 **)(v7 + 92);
    if ( !result )
    {
      sub_254DA40(29001);
      sub_254EBA4(18, *(_DWORD *)off_A9A02BC);
      v8 = *v6;
      if ( !*(_DWORD *)(*v6 + 116) )
      {
        sub_24BAE40();
        v8 = *v6;
      }
      v9 = *(_DWORD *)(v8 + 92);
      *(_DWORD *)(v9 + 8) = 0;
      *(_BYTE *)(v9 + 50) = 0;
      *(_BYTE *)v9 = 1;
      result = sub_24BE930(0);
      v10 = *(_DWORD *)(*v6 + 92);
      *(_DWORD *)(v10 + 60) = result;
      *(_BYTE *)(v10 + 52) = 0;
      *(_BYTE *)(v10 + 51) = a2;
    }
  }
  return result;
}

PSEUDO-CODE FOR 3RD METHOD (sub_254FA18):
─────────────────────────────────────────
int __fastcall sub_254FA18(int a1, int a2)
{
  int v4; // r6
  int result; // r0
  int *v6; // r9
  int v7; // r0
  int v8; // r0
  int v9; // r1
  int v10; // r4
  unsigned int v11; // r7
  _DWORD *v12; // r10
  _DWORD *v13; // r11
  int v14; // r0
  int v15; // r6
  int v16; // r1
  int v17; // r0
  int v18; // r0
  int v19; // r0
  int v20; // r0

  if ( !byte_ADDCBA2 )
  {
    sub_24BAE30(off_A9A02B8); → off_A9A02B8
    sub_24BAE30(off_A9A02C0);
    sub_24BAE30(off_A9A02C4);
    sub_24BAE30(off_A98645C);
    sub_24BAE30(off_A9A02C8);
    sub_24BAE30(off_A9A02CC);
    byte_ADDCBA2 = 1;
  }
  if ( sub_24C0F90(2, 0) )
  {
    v4 = sub_24C0FA0(2, 0);
    if ( !v4 )
      sub_24BAE90(0);
    return sub_24C11CC(v4, a1, a2, 0);
  }
  else
  {
    v6 = (int *)off_A9A02B8; → off_A9A02B8
    v7 = *(_DWORD *)off_A9A02B8;
    if ( !*(_DWORD *)(*(_DWORD *)off_A9A02B8 + 116) ) 
    {
      sub_24BAE40();
      v7 = *v6;
    }
    v8 = *(_DWORD *)(v7 + 92);
    *(_DWORD *)(v8 + 44) = a1;
    sub_24BAE80(v8 + 44, a1);
    result = sub_24BB150(a1, 0);
    if ( !result )
    {
      if ( a2 )
      {
        v9 = *(_DWORD *)(a2 + 12);
        if ( v9 >= 1 )
        {
          v10 = a2 + 16;
          v11 = 0;
          v12 = off_A98645C;
          v13 = off_A9A02C4;
          do
          {
            v14 = *v6;
            if ( !*(_DWORD *)(*v6 + 116) )
            {
              sub_24BAE40();
              v9 = *(_DWORD *)(a2 + 12);
              v14 = *v6;
            }
            v15 = *(_DWORD *)(*(_DWORD *)(v14 + 92) + 44);
            if ( v9 <= v11 )
              sub_24BAF00();
            v16 = sub_24BBDA0(v15, *v12, *(_DWORD *)(v10 + 4 * v11), 0);
            v17 = *(_DWORD *)(*v6 + 92);
            *(_DWORD *)(v17 + 44) = v16;
            sub_24BAE80(v17 + 44, v16);
            if ( *(_DWORD *)(a2 + 12) <= v11 )
              sub_24BAF00();
            v18 = sub_24BF190(*v13, *(_DWORD *)(v10 + 4 * v11), 0);
            sub_254EBA4(18, v18);
            v9 = *(_DWORD *)(a2 + 12);
            ++v11;
          }
          while ( (int)v11 < v9 );
        }
      }
      v19 = sub_24BF190(*(_DWORD *)off_A9A02C8, a1, 0);
      sub_254EBA4(18, v19);
      v20 = sub_24BF190(*(_DWORD *)off_A9A02CC, *(_DWORD *)off_A9A02C0, 0);
      return sub_254EBA4(18, v20);
    }
  }
  return result;
}

================================================================================
🎯 GOLDEN METHODE - MFHPGMELLCC
================================================================================

    // Methods 
    // RVA: 0x254F764 Offset: 0x254F764 VA: 0xB6CCF764
    public static bool EBCGNOGCKNA(string AKKPPLHOCPL, Dictionary<string, string> PMMDAKFBFBP) { }

    // RVA: 0x254F8E0 Offset: 0x254F8E0 VA: 0xB6CCF8E0
    public static void JDEDBONDHKF(string BCNPICAHGFE, bool OIGDJKJDKMA) { }

    // RVA: 0x254FA18 Offset: 0x254FA18 VA: 0xB6CCFA18
    public static void PJNFLLOBCAB(string MFLHABMMAJB, string[] KFEFHJABOLJ) { }

    // RVA: 0x254FC70 Offset: 0x254FC70 VA: 0xB6CCFC70
    public static void APMHBOHMHOB() { }

    // RVA: 0x254FDD8 Offset: 0x254FDD8 VA: 0xB6CCFDD8  ← GOLDEN METHODE
    public static void AJEDNJODKIG() { }

✨ WHY GOLDEN? Only one off_ in the pseudo-code!

GOLDEN PSEUDO-CODE (sub_254FDD8):
─────────────────────────────────
int sub_254FDD8()
{
  int v0; // r4
  int result; // r0
  int *v2; // r4
  int v3; // r0

  if ( !byte_ADDCBA4 )
  {
    sub_24BAE30(off_A9A02B8); → off_A9A02B8
    byte_ADDCBA4 = 1;
  }
  if ( sub_24C0F90(4, 0) )
  {
    v0 = sub_24C0FA0(4, 0);
    if ( !v0 )
      sub_24BAE90(0);
    return sub_24CA0FC(v0, 0);
  }
  else
  {
    v2 = (int *)off_A9A02B8;
    v3 = *(_DWORD *)off_A9A02B8;
    if ( !*(_DWORD *)(*(_DWORD *)off_A9A02B8 + 116) ) → off_A9A02B8
    {
      sub_24BAE40();
      v3 = *v2;
    }
    result = *(_DWORD *)(v3 + 92);
    *(_BYTE *)(result + 48) = 1;
  }
  return result;
}

================================================================================
B) PCNABJAFBDO CLASS
================================================================================

    // Methods
    // RVA: 0x2552A20 Offset: 0x2552A20 VA: 0xB6CD2A20
    public static void FHFMPABKGGG(string JJPLCFEKCJB) { }

    // RVA: 0x2552D3C Offset: 0x2552D3C VA: 0xB6CD2D3C
    public static void DMKGBCIJBPP(ReportGGPInfo NBLHNPAHGNA) { }

    // RVA: 0x2552E94 Offset: 0x2552E94 VA: 0xB6CD2E94
    public static int LMNGOJOJFNM(bool FAFMHOLMFBB, int NGNFLJHDAPG, long KJNOJPELECC = 0) { }

    // RVA: 0x25537B0 Offset: 0x25537B0 VA: 0xB6CD37B0
    public static int JGPAKNIFGML(string MFLHABMMAJB, long GMEOHKFLJJF, long NDJOAPCDAHF, bool GIKBINPHLAF, long KJNOJPELECC = 0) { }

    // RVA: 0x2553B7C Offset: 0x2553B7C VA: 0xB6CD3B7C
    public static int OAGGEANDDAD(string MLBAONCMBEJ) { }

    // RVA: 0x2553DD4 Offset: 0x2553DD4 VA: 0xB6CD3DD4
    public static int OIHNEDHGJJK(string JNOFECOLJBM) { }

    // RVA: 0x2553ED4 Offset: 0x2553ED4 VA: 0xB6CD3ED4
    public static int PHJFHLFNPIP(string OBCGMDDEGOG, string HFGPDFIAEKG, string OPGLGLHKGEB) { }

    // RVA: 0x2553FE4 Offset: 0x2553FE4 VA: 0xB6CD3FE4
    public static int FNCFOOAANHF(string OBCGMDDEGOG, string HFGPDFIAEKG, string OPGLGLHKGEB, string BLKOEHKJAFF, string AEHHHOBHOAJ, string AECLMHIKBGC) { }

    // RVA: 0x2553458 Offset: 0x2553458 VA: 0xB6CD3458
    public static int DLBACIOAMGL(string ELOPIKDJLDF) { }

    // RVA: 0x255352C Offset: 0x255352C VA: 0xB6CD352C
    public static int LBEDIDELFID(string GINIMEGGJIF) { }

    // RVA: 0x25541A4 Offset: 0x25541A4 VA: 0xB6CD41A4  ← GOLDEN METHODE
    public static int OMNPLCKDCOA(string NOKJAAEFCLM) { }

    // RVA: 0x25542A4 Offset: 0x25542A4 VA: 0xB6CD42A4
    public static byte[] CEJMCCMFJJB() { }

GOLDEN PSEUDO-CODE (sub_25541A4):
─────────────────────────────────
int __fastcall sub_25541A4(int a1)
{
  int v2; // r5
  int *v4; // r5
  int v5; // r0

  if ( !byte_ADDCBC3 )
  {
    sub_24BAE30(off_A9A0338); → off_A9A0338
    byte_ADDCBC3 = 1;
  }
  if ( sub_24C0F90(70, 0) )
  {
    v2 = sub_24C0FA0(70, 0);
    if ( !v2 )
      sub_24BAE90(0);
    return sub_24C1F64(v2, a1, 0);
  }
  else
  {
    v4 = (int *)off_A9A0338;
    v5 = *(_DWORD *)off_A9A0338;
    if ( !*(_DWORD *)(*(_DWORD *)off_A9A0338 + 116) ) → off_A9A0338
    {
      sub_24BAE40();
      v5 = *v4;
    }
    if ( **(_BYTE **)(v5 + 92) )
    {
      if ( !*(_DWORD *)(v5 + 116) )
        sub_24BAE40();
      return sub_2553C80(120, 0, a1, 0, 0, 0, 0, 0);
    }
    else
    {
      return -1;
    }
  }
}

PSEUDO-CODE (sub_255352C):
─────────────────────────
int __fastcall sub_255352C(int a1)
{
  int v2; // r5

  if ( !byte_ADDCBC2 )
  {
    sub_24BAE30(off_A9A0338); → off_A9A0338
    byte_ADDCBC2 = 1;
  }
  if ( sub_24C0F90(62, 0) )
  {
    v2 = sub_24C0FA0(62, 0);
    if ( !v2 )
      sub_24BAE90(0);
    return sub_24C1F64(v2, a1, 0);
  }
  else
  {
    if ( !*(_DWORD *)(*(_DWORD *)off_A9A0338 + 116) ) → off_A9A0338
      sub_24BAE40();
    return sub_2553C80(109, 0, a1, 0, 0, 0, 0, 0);
  }
}

================================================================================
📋 FIELDS FROM DUMP.CS
================================================================================

MFHPGMELLCC FIELDS:
───────────────────
public class MFHPGMELLCC // TypeDefIndex: 1568
{
    // Fields
    public static bool OFILJKNCLPL;                          // 0x0
    public static MFHPGMELLCC.AJIAOOPCKBC EIEICOFJAGK;      // 0x4
    public static uint DNNFOOGPFHO;                          // 0x8
    public static MFHPGMELLCC.KMMCHHFAPAO IHFAKODFHLN;       // 0xC
    private static Dictionary<string, string> GFABLDLLFLC;  // 0x10
    private static Dictionary<string, string> MFAHGKBMEJA;  // 0x14
    private static int CKIPBOCGEAD;                          // 0x18
    private static float HACPJJINDHE;                        // 0x1C
    private static string NBGNNKGCEOH;                       // 0x20
    public static Dictionary<string, bool> BEIAIGMGKAI;      // 0x24
    public static Dictionary<string, Dictionary<string, string>> LEPELCKMEOJ; // 0x28
    public static string JOKOCAOBHIH;                         // 0x2C
    private static bool PHEEFAHAHFE;                          // 0x30
    private static bool IBJJDBEJMLD;                          // 0x31
    private static bool CAANLIGMMKP;                          // 0x32
    private static bool KIBPPIFNAKC;                          // 0x33
    private static bool GPANAPICKMA;                          // 0x34
    private static uint EHEJDNLIKPJ;                          // 0x38
    public static float IKNJCAGCGDL;                          // 0x3C
    public static bool ANFAMBFAHHB;                           // 0x40
    private static bool HDJALNKOBJM;                          // 0x41
}

PCNABJAFBDO FIELDS:
───────────────────
public static class PCNABJAFBDO // TypeDefIndex: 1570
{
    // Fields
    private static bool FJPIDPLAOLB;          // 0x0
    private static bool EFCGJFLJAEL;          // 0x1
    private static int PEEKMAIOKOM;           // 0x4
    private static bool ENONCFFMNLC;          // 0x8
    private const string MKGIFBAHBJO = "13.2";
    private const string AJJLCCPNMDC = "4.5";
    private static string JLGIMNGKGLG;        // 0xC
    private static long KELKEEMEPBN;          // 0x10
    private static long FBCIKEOBPLO;          // 0x18
    private static string IPACBPHKMJM;        // 0x20
    private static string FFLECAGEMBI;        // 0x24
    private static long PDFHIFNOMAB;          // 0x28
    private static long[] CLIHDHKHLKC;        // 0x30
    private static float HACPJJINDHE;         // 0x34
    private static string NBGNNKGCEOH;        // 0x38
    public static bool IOHDGCLENAN;           // 0x3C
    public static bool FFMCFIAGADG;           // 0x3D
    public static bool LIFMGNBIDPM;           // 0x3E
    public static bool IMCKFEHELJK;           // 0x3F
    public static bool PKHIBFONEOB;           // 0x40
    private static List<byte> PMEJNLOMNHB;    // 0x44
    private static HMJPCGCBNHI MKJMCGALJDK;   // 0x48
    public static int MNAHMKDJCEE;            // 0x4C
    public const int AEBFCLGMPDJ = -100;
}

================================================================================
📌 ANTI-HACK TYPEINFO OFFSETS
================================================================================

AntiHackTypeInfo.MFHPGMELLCC  = 0xA9A02B8
AntiHackTypeInfo.PCNABJAFBDO  = 0xA9A0338

================================================================================
🎯 SUMMARY - KEY OFFSETS TO FIND IN IDA
================================================================================

MFHPGMELLCC:
  - off_A9A02B8 (Main TypeInfo offset)
 

PCNABJAFBDO:
  - off_A9A0338 (Main TypeInfo offset)

================================================================================
✅ COMPLETED OFFSETS.CS (Anti-Hack Section)
================================================================================

// AntiHack TypeInfo
internal static class AntiHackTypeInfo
{
    internal static uint MFHPGMELLCC = 0xA9A02B8;
    internal static uint PCNABJAFBDO = 0xA9A0338;
}

// AntiHack Part 1 (MFHPGMELLCC)
internal static class AntiHack1
{
    internal static uint OFILJKNCLPL = 0x00;
    internal static uint EIEICOFJAGK = 0x04;
    internal static uint DNNFOOGPFHO = 0x08;
    internal static uint IHFAKODFHLN = 0x0C;
    internal static uint GFABLDLLFLC = 0x10;
    internal static uint MFAHGKBMEJA = 0x14;
    internal static uint CKIPBOCGEAD = 0x18;
    internal static uint HACPJJINDHE = 0x1C;
    internal static uint NBGNNKGCEOH = 0x20;
    internal static uint BEIAIGMGKAI = 0x24;
    internal static uint LEPELCKMEOJ = 0x28;
    internal static uint JOKOCAOBHIH = 0x2C;
    internal static uint PHEEFAHAHFE = 0x30;
    internal static uint IBJJDBEJMLD = 0x31;
    internal static uint CAANLIGMMKP = 0x32;
    internal static uint KIBPPIFNAKC = 0x33;
    internal static uint GPANAPICKMA = 0x34;
    internal static uint EHEJDNLIKPJ = 0x38;
    internal static uint IKNJCAGCGDL = 0x3C;
    internal static uint ANFAMBFAHHB = 0x40;
    internal static uint HDJALNKOBJM = 0x41;
}

// AntiHack Part 2 (PCNABJAFBDO)
internal static class AntiHack2
{
    internal static uint FJPIDPLAOLB = 0x00;
    internal static uint EFCGJFLJAEL = 0x01;
    internal static uint PEEKMAIOKOM = 0x04;
    internal static uint ENONCFFMNLC = 0x08;
    internal static uint JLGIMNGKGLG = 0x0C;
    internal static uint KELKEEMEPBN = 0x10;
    internal static uint FBCIKEOBPLO = 0x18;
    internal static uint IPACBPHKMJM = 0x20;
    internal static uint FFLECAGEMBI = 0x24;
    internal static uint PDFHIFNOMAB = 0x28;
    internal static uint CLIHDHKHLKC = 0x30;
    internal static uint PC_HACPJJINDHE = 0x34;
    internal static uint PC_NBGNNKGCEOH = 0x38;
    internal static uint IOHDGCLENAN = 0x3C;
    internal static uint FFMCFIAGADG = 0x3D;
    internal static uint LIFMGNBIDPM = 0x3E;
    internal static uint IMCKFEHELJK = 0x3F;
    internal static uint PKHIBFONEOB = 0x40;
    internal static uint PMEJNLOMNHB = 0x44;
    internal static uint MKJMCGALJDK = 0x48;
    internal static uint MNAHMKDJCEE = 0x4C;
}

================================================================================
🔴 IMPORTANT NOTES:
================================================================================

1. These offsets are from OB54 V7a - may vary in other versions
2. Always verify with your specific dump.cs file
3. The "Golden Methods" have only one off_ reference, making them easy to find
4. Use IDA Pro's F5 (Hex-Rays decompiler) to view pseudo-code
5. The TypeInfo offsets (0xA9A02B8 and 0xA9A0338) are used as base addresses

================================================================================
📌 HOW TO USE THIS GUIDE:
================================================================================

1. Open your dump.cs file
2. Search for '// Namespace: ffantihack'
3. Locate MFHPGMELLCC and PCNABJAFBDO classes
4. Copy the RVA offsets from the methods
5. Jump to those addresses in IDA Pro
6. Press F5 to view pseudo-code
7. Look for off_ references (these are the TypeInfo offsets)
8. Add the field offsets to your offsets.cs

================================================================================
                    END OF ANTI-CHEAT GUIDE
================================================================================`;
}
            function extractOffsets(content) {
                const results = [];
                const lines = content.split('\n');

             // --- LootPickupList: find 'public class LevelContainerBase : BaseLevelObject, IPVSItemActive //' then first 'protected List<...>' in class body ---
for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line.startsWith('public class LevelContainerBase : BaseLevelObject, IPVSItemActive //')) continue;

    // Class body start ({ line) dhoondo
    let braceLine = -1;
    for (let k = i; k < Math.min(i + 5, lines.length); k++) {
        if (lines[k].includes('{')) { braceLine = k; break; }
    }
    if (braceLine === -1) break;

    // Class body mein first 'protected List<...> ... // 0x...' dhoondo
    for (let j = braceLine + 1; j < lines.length; j++) {
        const bodyLine = lines[j].trim();

        // Class khatam? (closing brace at column 0)
        if (bodyLine === '}' || bodyLine.startsWith('}')) break;

        const m = bodyLine.match(/^protected\s+List<[^>]+>\s+\w+;\s*\/\/\s*(0x[0-9A-Fa-f]+)/);
        if (m) {
            results.push({
                label: 'LootPickupList',
                offset: m[1],
                class: 'LevelContainerBase',
                typedef: 'N/A',
                line: bodyLine,
                type: 'List',
                field: bodyLine.match(/protected\s+List<[^>]+>\s+(\w+);/)[1]
            });
            break;
        }
    }
    break; // anchor mil gaya, aage mat dhoondo
}

              const lootPickup = results.find(r => r.label === 'LootPickupList');
    if (lootPickup) {
        const fieldNameMatch = lootPickup.line.match(/protected\s+List<[^>]+>\s+(\w+);/);
        const fieldName = fieldNameMatch ? fieldNameMatch[1] : null;

        if (fieldName) {
            const sameFieldRe = new RegExp(
                `^protected\\s+List<[^>]+>\\s+${fieldName};\\s*//\\s*(0x[0-9A-Fa-f]+)`
            );

            for (let i = 0; i < lines.length; i++) {
                const line = lines[i].trim();
                const m = line.match(sameFieldRe);
                if (m && m[1] !== lootPickup.offset) {
                    results.push({
                        label: 'LootPickupListAlt',
                        offset: m[1],
                        class: 'Unknown',
                        typedef: 'N/A',
                        line: line,
                        type: 'List',
                        field: fieldName
                    });
                    break;
                }
            }
        }
    }

                                // --- IsGod & GodEndTime (anchor + sequence based) ---
                // Anchor: public float ActionWinterLandDeerStartTime; // 0xB38
                // Sequence after anchor: protected bool → private ResourceID → private bool (IsGod) → private float (GodEndTime)
                for (let i = 0; i < lines.length; i++) {
                    const line = lines[i].trim();
                    if (!line.includes('public float ActionWinterLandDeerStartTime;')) continue;

                    // Anchor mil gaya — ab aage sequence dhundo
                    for (let j = i + 5; j < Math.min(i + 40, lines.length - 3); j++) {
                        const l0 = lines[j].trim();
                        const l1 = lines[j + 1].trim();
                        const l2 = lines[j + 2].trim();
                        const l3 = lines[j + 3].trim();

                        if (!l0.startsWith('protected bool ')) continue;
                        if (!l1.startsWith('private ResourceID ')) continue;
                        if (!l2.startsWith('private bool ')) continue;
                        if (!l3.startsWith('private float ')) continue;

                        const m2 = l2.match(/^private\s+bool\s+(\w+);\s*\/\/\s*(0x[0-9A-Fa-f]+)/);
                        const m3 = l3.match(/^private\s+float\s+(\w+);\s*\/\/\s*(0x[0-9A-Fa-f]+)/);
                        if (!m2 || !m3) continue;

                        results.push({
                            label: 'IsGod',
                            offset: m2[2],
                            class: 'Player',
                            typedef: 'N/A',
                            line: l2,
                            type: 'bool',
                            field: m2[1]
                        });

                        results.push({
                            label: 'GodEndTime',
                            offset: m3[2],
                            class: 'Player',
                            typedef: 'N/A',
                            line: l3,
                            type: 'float',
                            field: m3[1]
                        });

                        break;
                    }
                    break; // anchor mil gaya, aage mat dhoondo
                }

                // --- isFemale: find 'public bool recyling; //' then first 'private bool ... k__BackingField' in next 8 lines ---
for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line.startsWith('public bool recyling; //')) continue;

    for (let j = i + 1; j < lines.length && j <= i + 8; j++) {
        const nextLine = lines[j].trim();
        const m = nextLine.match(
            /^private\s+bool\s+<[A-Za-z0-9_]+>k__BackingField;\s*\/\/\s*(0x[0-9A-Fa-f]+)/
        );
        if (m) {
            results.push({
                label: 'isFemale',
                offset: m[1],
                class: 'Unknown',
                typedef: 'N/A',
                line: nextLine,
                type: 'bool',
                field: nextLine.match(/<([A-Za-z0-9_]+)>/)[1]
            });
            break;
        }
    }
    break; // anchor mil gaya, aage mat dhoondo
}

                                // --- GlueWallCount (anchor + sequence based, skips extra lines) ---
                // Anchor: public SafeReference<uint> PersonalShopUpgrade; // 0x1390
                // Sequence BEFORE anchor: private float → private int (GlueWallCount) → private float → private bool
                // Note: GlueWallCount is 2 lines BEFORE anchor (0x12AC vs 0x1390). Actually far above.
                // Better: anchor is AFTER GlueWallCount. We scan BACKWARDS from anchor,
                // OR use the sequence: private float → private int → private float → private bool
                (function () {
                    // Find anchor
                    let anchorIdx = -1;
                    for (let i = 0; i < lines.length; i++) {
                        if (lines[i].trim().includes('public SafeReference<uint> PersonalShopUpgrade;')) {
                            anchorIdx = i;
                            break;
                        }
                    }

                    if (anchorIdx === -1) {
                        console.warn('[GlueWallCount] ❌ Anchor NOT found: "public SafeReference<uint> PersonalShopUpgrade;"');
                        return;
                    }

                    console.log(`[GlueWallCount] ✅ Anchor found at line ${anchorIdx + 1}`);

                    const collectFieldsBackward = (startIdx, maxScan, wanted) => {
                        const found = [];
                        for (let k = startIdx; k > Math.max(startIdx - maxScan, 0); k--) {
                            const t = lines[k].trim();
                            if (!t) continue;
                            if (t.startsWith('//')) continue;
                            if (t.startsWith('[') && t.includes(']')) continue;
                            if (t === '{' || t === '}') continue;
                            if (t.startsWith('public ') || t.startsWith('private ') ||
                                t.startsWith('protected ') || t.startsWith('internal ')) {
                                found.push({ line: t, idx: k });
                                if (found.length >= wanted) break;
                            }
                        }
                        return found.reverse(); // reverse to get chronological order (earliest → latest)
                    };

                    // Scan backwards from anchor (max 800 lines back) to find sequence
                    // Sequence: private float → private int → private float → private bool
                    //          (PNLIFEGGCHH) (HOAIACCBAPC) (CFJAOEKBFAP) (NHGMKAMOAKJ)
                    //          (0x12A8)     (0x12AC=Glue) (0x12B0)    (0x12B4)
                    // We find the LAST occurrence of this 4-pattern before anchor
                    let found = false;

                    for (let j = anchorIdx - 1; j > Math.max(anchorIdx - 800, 0); j--) {
                        const fields = collectFieldsBackward(j, 20, 4);
                        if (fields.length < 4) continue;

                        const f0 = fields[0].line;
                        const f1 = fields[1].line;
                        const f2 = fields[2].line;
                        const f3 = fields[3].line;

                        if (!f0.startsWith('private float ')) continue;
                        if (!f1.startsWith('private int ')) continue;
                        if (!f2.startsWith('private float ')) continue;
                        if (!f3.startsWith('private bool ')) continue;

                        const m1 = f1.match(/^private\s+int\s+(\w+);\s*\/\/\s*(0x[0-9A-Fa-f]+)/);
                        if (!m1) continue;

                        results.push({
                            label: 'GlueWallCount',
                            offset: m1[2],
                            class: 'Player',
                            typedef: 'N/A',
                            line: f1,
                            type: 'int',
                            field: m1[1]
                        });

                        console.log(`[GlueWallCount] ✅ GlueWallCount = ${m1[1]} @ ${m1[2]}`);
                        found = true;
                        break;
                    }

                    if (!found) {
                        console.warn('[GlueWallCount] ❌ Sequence NOT found. Expected: private float → private int → private float → private bool');
                    }
                })();

                             // --- TimeToSkydiving & BagPackHidden (anchor: Is3PStopFire_WaitingChangeClipAnim) ---
                for (let i = 0; i < lines.length; i++) {
                    const line = lines[i].trim();
                    if (!line.includes('public bool Is3PStopFire_WaitingChangeClipAnim;')) continue;

                    // TimeToSkydiving: private float ... // 0xAE0
                    for (let j = i + 1; j < lines.length && j <= i + 6; j++) {
                        const nextLine = lines[j].trim();
                        const m = nextLine.match(/^private\s+float\s+(\w+);\s*\/\/\s*(0x[0-9A-Fa-f]+)/);
                        if (m) {
                            results.push({
                                label: 'TimeToSkydiving',
                                offset: m[2],
                                class: 'Player',
                                typedef: 'N/A',
                                line: nextLine,
                                type: 'float',
                                field: m[1]
                            });
                            break;
                        }
                    }

                    // BagPackHidden: private bool ... // 0xAE4
                    for (let j = i + 1; j < lines.length && j <= i + 6; j++) {
                        const nextLine = lines[j].trim();
                        const m = nextLine.match(/^private\s+bool\s+(\w+);\s*\/\/\s*(0x[0-9A-Fa-f]+)/);
                        if (m) {
                            results.push({
                                label: 'BagPackHidden',
                                offset: m[2],
                                class: 'Player',
                                typedef: 'N/A',
                                line: nextLine,
                                type: 'bool',
                                field: m[1]
                            });
                            break;
                        }
                    }

                    break; // anchor mil gaya, aage mat dhoondo
                }

             // --- LootTransformComponent: direct find 'private LTransform lTransform; // 0x...' ---

             // --- LootTransformComponent: direct find 'private LTransform lTransform; // 0x...' ---
for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    const m = line.match(/^private\s+LTransform\s+lTransform;\s*\/\/\s*(0x[0-9A-Fa-f]+)/);
    if (m) {
        results.push({
            label: 'LootTransformComponent',
            offset: m[1],
            class: 'Unknown',
            typedef: 'N/A',
            line: line,
            type: 'LTransform',
            field: 'lTransform'
        });
        break;
    }
}
             
                // --- StaticClass ---
                for (const line of lines) {
                    if (line.includes('private float shb5;') && line.includes('0x5C')) {
                        const offsetMatch = line.match(/0x[0-9A-Fa-f]+/);
                        if (offsetMatch) {
                            results.push({
                                label: 'StaticClass',
                                offset: offsetMatch[0],
                                class: 'Unknown',
                                typedef: 'N/A',
                                line: line.trim(),
                                type: 'float',
                                field: 'shb5'
                            });
                            break;
                        }
                    }
                }

                // --- WeaponData (999999 constant) ---
                const classPattern = /\/\/\s*Namespace:\s*COW\.GamePlay\s*\n\s*internal\s+class\s+(\w+)\s*:.*?IBridgingEntity\s*\/\/\s*TypeDefIndex:\s*(\d+)\s*\{([^}]*)\}/g;
                let match;
                const classMatches = [];
                while ((match = classPattern.exec(content)) !== null) {
                    classMatches.push(match);
                }
                for (const cm of classMatches) {
                    const class_name = cm[1];
                    const typedef = cm[2];
                    const class_body = cm[3];
                    if (class_body.includes('private const int') && class_body.includes('999999')) {
                        const fieldPattern = /\[CompilerGenerated\]\s*\n\s*private\s+(\w+)\s+<(\w+)>k__BackingField;\s*\/\/\s*(0x[0-9A-Fa-f]+)/g;
                        let fm;
                        while ((fm = fieldPattern.exec(class_body)) !== null) {
                            const field_type = fm[1];
                            const field_name = fm[2];
                            const offset = fm[3];
                            if (!primitiveTypes.has(field_type)) {
                                results.push({
                                    label: 'WeaponData',
                                    offset: offset,
                                    class: class_name,
                                    typedef: typedef,
                                    line: `[CompilerGenerated]\nprivate ${field_type} <${field_name}>k__BackingField; // ${offset}`,
                                    type: field_type,
                                    field: field_name
                                });
                            }
                        }
                        break;
                    }
                }

                // --- Player class fields ---
                const playerPattern = /internal\s+class\s+Player\s*:.*?TypeDefIndex:\s*(\d+)\s*\{([^}]*)\}/s;
                const playerMatch = content.match(playerPattern);
                if (playerMatch) {
                    const typedef = playerMatch[1];
                    const classBody = playerMatch[2];

                    // Weapon
                    const weaponMatch = classBody.match(/(?:public|protected|private|internal)\s+(\w+)\s+ActiveUISightingWeapon;\s*\/\/\s*(0x[0-9A-Fa-f]+)/);
                    if (weaponMatch) {
                        results.push({
                            label: 'Weapon',
                            offset: weaponMatch[2],
                            class: 'Player',
                            typedef: typedef,
                            line: weaponMatch[0].trim(),
                            type: weaponMatch[1],
                            field: 'ActiveUISightingWeapon'
                        });
                    }

                    // PlayerAttributes
                    const attrMatch = classBody.match(/(?:public|protected|private|internal)\s+PlayerAttributes\s+(\w+);\s*\/\/\s*(0x[0-9A-Fa-f]+)/);
                    if (attrMatch) {
                        results.push({
                            label: 'PlayerAttributes',
                            offset: attrMatch[2],
                            class: 'Player',
                            typedef: typedef,
                            line: attrMatch[0].trim(),
                            type: 'PlayerAttributes',
                            field: attrMatch[1]
                        });
                    }

                    // FollowCamera
                    const followcamMatch = classBody.match(/protected\s+FollowCamera\s+\w+;\s*\/\/\s*(0x[0-9A-Fa-f]+)/);
                    if (followcamMatch) {
                        const fieldNameMatch = followcamMatch[0].match(/protected\s+FollowCamera\s+(\w+);/);
                        const fieldName = fieldNameMatch ? fieldNameMatch[1] : 'Unknown';
                        results.push({
                            label: 'FollowCamera',
                            offset: followcamMatch[1],
                            class: 'Player',
                            typedef: typedef,
                            line: `protected FollowCamera ${fieldName}; // ${followcamMatch[1]}`,
                            type: 'FollowCamera',
                            field: fieldName
                        });
                    }

                    // AimRotation
                    const aimrotationMatch = classBody.match(/\[CompilerGenerated\]\s*\n\s*private\s+Quaternion\s+<(\w+)>k__BackingField;\s*\/\/\s*(0x[0-9A-Fa-f]+)/);
                    if (aimrotationMatch) {
                        results.push({
                            label: 'AimRotation',
                            offset: aimrotationMatch[2],
                            class: 'Player',
                            typedef: typedef,
                            line: `[CompilerGenerated]\nprivate Quaternion <${aimrotationMatch[1]}>k__BackingField; // ${aimrotationMatch[2]}`,
                            type: 'Quaternion',
                            field: aimrotationMatch[1]
                        });
                    }
                }

                // --- NoReload ---
                const noreloadMatch = content.match(/public\s+bool\s+ShootNoReload;\s*\/\/\s*(0x[0-9A-Fa-f]+)/);
                if (noreloadMatch) {
                    const before = content.substring(0, noreloadMatch.index);
                    const classMatch2 = before.match(/internal\s+class\s+(\w+)/);
                    const className2 = classMatch2 ? classMatch2[1] : 'Unknown';
                    const typedefMatch2 = before.match(/TypeDefIndex:\s*(\d+)/);
                    const typedef2 = typedefMatch2 ? typedefMatch2[1] : 'Unknown';
                    results.push({
                        label: 'NoReload',
                        offset: noreloadMatch[1],
                        class: className2,
                        typedef: typedef2,
                        line: `public bool ShootNoReload; // ${noreloadMatch[1]}`,
                        type: 'bool',
                        field: 'ShootNoReload'
                    });
                }

                // --- WeaponRecoil ---
                                // --- WeaponRecoil (STRUCTURE-ONLY, survives obfuscation updates) ---
                let mlfcIdx = -1;
                for (let i = 0; i < lines.length; i++) {
                    if (lines[i].includes('public class MultiLineFireConfig // TypeDefIndex:')) {
                        mlfcIdx = i;
                        break;
                    }
                }

                if (mlfcIdx !== -1) {
                    const isTypeDecl = (ln) =>
                        /^\s*(public|internal|private|protected)\s+(static\s+|abstract\s+|sealed\s+|partial\s+)*(class|enum|struct|interface)\s+\w+/.test(ln);

                    const findPrevTypeDecl = (idx) => {
                        for (let i = idx - 1; i >= 0; i--) {
                            if (isTypeDecl(lines[i])) return i;
                        }
                        return -1;
                    };

                    const findBraceLine = (declIdx) => {
                        for (let j = declIdx; j < lines.length; j++) {
                            if (lines[j].includes('{')) return j;
                        }
                        return -1;
                    };

                    const getFieldLines = (braceLine) => {
                        const fields = [];
                        for (let j = braceLine + 1; j < Math.min(braceLine + 60, lines.length); j++) {
                            const t = lines[j].trim();
                            if (t.startsWith('// Methods')) break;
                            if (!t) continue;
                            if (t.startsWith('private ') || t.startsWith('public ') ||
                                t.startsWith('protected ') || t.startsWith('internal ')) {
                                fields.push(t);
                            }
                        }
                        return fields;
                    };

                    // Back 2 type decls from MultiLineFireConfig -> structure-check class
                    const p1 = findPrevTypeDecl(mlfcIdx);
                    const p2 = p1 !== -1 ? findPrevTypeDecl(p1) : -1;

                    let verifyOk = false;
                    if (p2 !== -1) {
                        const b2 = findBraceLine(p2);
                        if (b2 !== -1) {
                            const f2 = getFieldLines(b2);
                            if (f2.length >= 3 &&
                                /^private\s+AttackableEntity\s+\w+\s*;/.test(f2[0]) &&
                                /^private\s+Transform\s+\w+\s*;/.test(f2[2])) {
                                verifyOk = true;
                            }
                        }
                    }

                    // Back 2 more decls -> WeaponRecoil holder class
                    if (verifyOk) {
                        const p3 = findPrevTypeDecl(p2);
                        const p4 = p3 !== -1 ? findPrevTypeDecl(p3) : -1;
                        if (p4 !== -1) {
                            const b4 = findBraceLine(p4);
                            if (b4 !== -1) {
                                const f4 = getFieldLines(b4);
                                if (f4.length > 0) {
                                    const firstField = f4[0];
                                    const floatMatch = firstField.match(/^private\s+float\s+(\w+)\s*;\s*\/\/\s*(0x[0-9A-Fa-f]+)/);
                                    if (floatMatch) {
                                        const fieldName = floatMatch[1];
                                        const offset = floatMatch[2];
                                        const classNameMatch = lines[p4].match(/class\s+(\w+)/);
                                        const typedefMatch = lines[p4].match(/TypeDefIndex:\s*(\d+)/);
                                        results.push({
                                            label: 'WeaponRecoil',
                                            offset: offset,
                                            class: classNameMatch ? classNameMatch[1] : 'Unknown',
                                            typedef: typedefMatch ? typedefMatch[1] : 'N/A',
                                            line: firstField,
                                            type: 'float',
                                            field: fieldName
                                        });
                                    }
                                }
                            }
                        }
                    }
                }

                // --- CurrentBehaviour / CurrentObserver ---
                for (let i = 0; i < lines.length - 3; i++) {
                    const line1 = lines[i].trim();
                    const line2 = lines[i+1].trim();
                    const line3 = lines[i+2].trim();
                    const line4 = lines[i+3].trim();
                    
                    if (!line1.startsWith('protected') || !line2.startsWith('protected') || 
                        !line3.startsWith('protected') || !line4.startsWith('protected')) continue;
                    if (!line4.includes('Dictionary') || !line4.includes(', int>')) continue;
                    if (line1.includes('Dictionary') || line2.includes('Dictionary') || line3.includes('Dictionary')) continue;
                    
                    const type1 = line1.split(/\s+/)[1];
                    const type2 = line2.split(/\s+/)[1];
                    const type3 = line3.split(/\s+/)[1];
                    if (primitiveTypes.has(type1) || primitiveTypes.has(type2) || primitiveTypes.has(type3)) continue;
                    
                    const dictMatch = line4.match(/Dictionary<([^,]+),\s*int>/);
                    if (dictMatch && primitiveTypes.has(dictMatch[1])) continue;
                    
                    const offsetMatch = line1.match(/0x[0-9A-Fa-f]+/);
                    if (offsetMatch) {
                        results.push({
                            label: 'CurrentBehaviour / CurrentObserver',
                            offset: offsetMatch[0],
                            class: 'Unknown',
                            typedef: 'N/A',
                            line: line1,
                            type: type1,
                            field: line1.split(/\s+/)[2] || 'Unknown'
                        });
                        break;
                    }
                }

                // --- ObserverPlayer ---
                for (let i = 0; i < lines.length - 1; i++) {
                    const line1 = lines[i].trim();
                    const line2 = lines[i+1].trim();
                    if (!line1.includes('k__BackingField;')) continue;
                    if (!line2.startsWith('private Player ')) continue;
                    const offsetMatch = line2.match(/0x[0-9A-Fa-f]+/);
                    if (offsetMatch) {
                        const fieldMatch = line2.match(/private Player (\w+);/);
                        results.push({
                            label: 'ObserverPlayer',
                            offset: offsetMatch[0],
                            class: 'Unknown',
                            typedef: 'N/A',
                            line: line2,
                            type: 'Player',
                            field: fieldMatch ? fieldMatch[1] : 'Unknown'
                        });
                        break;
                    }
                }

                // --- MatchStatus ---
                for (let i = 0; i < lines.length - 2; i++) {
                    const line1 = lines[i].trim();
                    const line2 = lines[i+1].trim();
                    const line3 = lines[i+2].trim();
                    if (!line1.startsWith('private bool ')) continue;
                    if (!line2.startsWith('protected ') || !line2.includes('.')) continue;
                    if (!line3.startsWith('protected GameObject ')) continue;
                    const offsetMatch = line2.match(/0x[0-9A-Fa-f]+/);
                    if (offsetMatch) {
                        const fieldMatch = line2.match(/protected\s+[\w.]+\s+(\w+);/);
                        const typeMatch = line2.match(/protected\s+([\w.]+)\s+\w+;/);
                        results.push({
                            label: 'MatchStatus',
                            offset: offsetMatch[0],
                            class: 'Unknown',
                            typedef: 'N/A',
                            line: line2,
                            type: typeMatch ? typeMatch[1] : 'Unknown',
                            field: fieldMatch ? fieldMatch[1] : 'Unknown'
                        });
                        break;
                    }
                }

                // --- LocalPlayer ---
                for (let i = 0; i < lines.length - 1; i++) {
                    const line1 = lines[i].trim();
                    const line2 = lines[i+1].trim();
                    if (!line1.startsWith('protected GameObject ')) continue;
                    if (!line2.startsWith('protected Player ')) continue;
                    const offsetMatch = line2.match(/0x[0-9A-Fa-f]+/);
                    if (offsetMatch) {
                        const fieldMatch = line2.match(/protected Player (\w+);/);
                        results.push({
                            label: 'LocalPlayer',
                            offset: offsetMatch[0],
                            class: 'Unknown',
                            typedef: 'N/A',
                            line: line2,
                            type: 'Player',
                            field: fieldMatch ? fieldMatch[1] : 'Unknown'
                        });
                        break;
                    }
                }

                // --- CurrentMatch ---
                const currentMatchPattern = /\/\/\s*Namespace:\s*COW\s*\n\s*internal\s+abstract\s+class\s+MatchGame\s*:\s*COWGameBase\s*\/\/\s*TypeDefIndex:\s*\d+\s*\n\{\s*\n\s*\/\/\s*Fields\s*\n\s*protected\s+(\w+)\s+m_Match;\s*\/\/\s*(0x[0-9A-Fa-f]+)/;
                const cmMatch = content.match(currentMatchPattern);
                if (cmMatch) {
                    results.push({
                        label: 'CurrentMatch',
                        offset: cmMatch[2],
                        class: 'MatchGame',
                        typedef: 'N/A',
                        line: `protected ${cmMatch[1]} m_Match; // ${cmMatch[2]}`,
                        type: cmMatch[1],
                        field: 'm_Match'
                    });
                }

                // --- Camera / MainCamera ---
                const mainCameraPattern = /\/\/\s*Namespace:\s*COW\s*\n\s*internal\s+class\s+VehicleMarkController\s*:\s*MonoBehaviour\s*\/\/\s*TypeDefIndex:\s*\d+\s*\n\{\s*\n\s*\/\/\s*Fields\s*\n.*?private\s+Camera\s+m_mainCamera;\s*\/\/\s*(0x[0-9A-Fa-f]+)/s;
                const mcMatch = content.match(mainCameraPattern);
                if (mcMatch) {
                    results.push({
                        label: 'Camera / MainCamera',
                        offset: mcMatch[1],
                        class: 'VehicleMarkController',
                        typedef: 'N/A',
                        line: `private Camera m_mainCamera; // ${mcMatch[1]}`,
                        type: 'Camera',
                        field: 'm_mainCamera'
                    });
                }

                // --- Player_Data ---
                for (let i = 0; i < lines.length - 3; i++) {
                    const line1 = lines[i].trim();
                    const line2 = lines[i+1].trim();
                    const line3 = lines[i+2].trim();
                    const line4 = lines[i+3].trim();
                    if (!line1.startsWith('public static Player.') || !line1.includes('HudPlayerSkillPassiveCDAnimEvt')) continue;
                    if (!line2.startsWith('public static Player.') || !line2.includes('HudPetSkillCDAnimEvt')) continue;
                    if (!line3.startsWith('public static Player.') || !line3.includes('m_LocalPlayerHitEvt')) continue;
                    if (!line4.startsWith('public static Player.') || !line4.includes('m_LPickupAreaEvt')) continue;
                    const offsetMatch = line2.match(/0x[0-9A-Fa-f]+/);
                    if (offsetMatch) {
                        const typeMatch = line2.match(/public static Player\.(\w+)\s+HudPetSkillCDAnimEvt;/);
                        results.push({
                            label: 'Player_Data',
                            offset: offsetMatch[0],
                            class: 'Player',
                            typedef: 'N/A',
                            line: line2,
                            type: `Player.${typeMatch ? typeMatch[1] : 'Unknown'}`,
                            field: 'HudPetSkillCDAnimEvt'
                        });
                        break;
                    }
                }

                // --- Avatar ---
                const avatarPattern = /\/\/\s*Namespace:\s*COW\.GamePlay\s*\n\s*internal\s+class\s+AvatarManager\s*:\s*MonoBehaviour\s*\/\/\s*TypeDefIndex:\s*\d+\s*\n\{\s*\n\s*\/\/\s*Fields\s*\n.*?internal\s+IUmaAvatar\s+(\w+);\s*\/\/\s*(0x[0-9A-Fa-f]+)/s;
                const avMatch = content.match(avatarPattern);
                if (avMatch) {
                    results.push({
                        label: 'Avatar',
                        offset: avMatch[2],
                        class: 'AvatarManager',
                        typedef: 'N/A',
                        line: `internal IUmaAvatar ${avMatch[1]}; // ${avMatch[2]}`,
                        type: 'IUmaAvatar',
                        field: avMatch[1]
                    });
                }

                // --- AvatarManager ---
                const avatarMgrPattern = /internal\s+class\s+Player\s*:.*?TypeDefIndex:\s*\d+\s*\{[^}]*protected\s+AvatarManager\s+(\w+);\s*\/\/\s*(0x[0-9A-Fa-f]+)/s;
                const amMatch = content.match(avatarMgrPattern);
                if (amMatch) {
                    results.push({
                        label: 'AvatarManager',
                        offset: amMatch[2],
                        class: 'Player',
                        typedef: 'N/A',
                        line: `protected AvatarManager ${amMatch[1]}; // ${amMatch[2]}`,
                        type: 'AvatarManager',
                        field: amMatch[1]
                    });
                }

                // --- ShadowState ---
                const shadowPattern = /internal\s+class\s+PlayerNetwork\s*:.*?TypeDefIndex:\s*\d+\s*\{[^}]*public\s+PlayerNetwork\.(\w+)\s+m_ShadowState;\s*\/\/\s*(0x[0-9A-Fa-f]+)/s;
                const shMatch = content.match(shadowPattern);
                if (shMatch) {
                    results.push({
                        label: 'ShadowState',
                        offset: shMatch[2],
                        class: 'PlayerNetwork',
                        typedef: 'N/A',
                        line: `public PlayerNetwork.${shMatch[1]} m_ShadowState; // ${shMatch[2]}`,
                        type: `PlayerNetwork.${shMatch[1]}`,
                        field: 'm_ShadowState'
                    });
                }

                // --- Avatar_Data ---
                const avatarDataPattern = /\[CompilerGenerated\]\s*\n\s*private\s+sealed\s+class\s+UIPresetAgentBubbleController\.<>c__DisplayClass23_0\s*\/\/\s*TypeDefIndex:\s*\d+\s*\n\{\s*\n\s*\/\/\s*Fields\s*\n.*?public\s+uint\s+avatarId;\s*\/\/\s*(0x[0-9A-Fa-f]+)/s;
                const adMatch = content.match(avatarDataPattern);
                if (adMatch) {
                    results.push({
                        label: 'Avatar_Data',
                        offset: adMatch[1],
                        class: 'UIPresetAgentBubbleController.<>c__DisplayClass23_0',
                        typedef: 'N/A',
                        line: `public uint avatarId; // ${adMatch[1]}`,
                        type: 'uint',
                        field: 'avatarId'
                    });
                }

                // --- Avatar_Data_IsTeam ---
                const isTeamPattern = /public\s+class\s+UMAData\s*:\s*MonoBehaviour\s*\/\/\s*TypeDefIndex:\s*\d+\s*\n\{\s*\n\s*\/\/\s*Fields\s*\n.*?public\s+bool\s+isTeammate;\s*\/\/\s*(0x[0-9A-Fa-f]+)/s;
                const itMatch = content.match(isTeamPattern);
                if (itMatch) {
                    results.push({
                        label: 'Avatar_Data_IsTeam',
                        offset: itMatch[1],
                        class: 'UMAData',
                        typedef: 'N/A',
                        line: `public bool isTeammate; // ${itMatch[1]}`,
                        type: 'bool',
                        field: 'isTeammate'
                    });
                }

                // --- Avatar_IsVisible ---
                const visiblePattern = /public\s+class\s+UmaAvatarSimple\s*:\s*UMAAvatarBase\s*,\s*IUmaAvatar\s*,\s*IUmaAvatarWithSlots\s*,\s*IUmaAvatarBase\s*\/\/\s*TypeDefIndex:\s*\d+\s*\n\{\s*\n\s*\/\/\s*Fields\s*\n.*?private\s+bool\s+IsVisible;\s*\/\/\s*(0x[0-9A-Fa-f]+)/s;
                const visMatch = content.match(visiblePattern);
                if (visMatch) {
                    results.push({
                        label: 'Avatar_IsVisible',
                        offset: visMatch[1],
                        class: 'UmaAvatarSimple',
                        typedef: 'N/A',
                        line: `private bool IsVisible; // ${visMatch[1]}`,
                        type: 'bool',
                        field: 'IsVisible'
                    });
                }

                // --- IsFiring (last TBTAction) ---
                const tbtactionIndices = [];
                lines.forEach((line, idx) => {
                    if (line.trim().startsWith('protected TBTAction ')) tbtactionIndices.push(idx);
                });
                if (tbtactionIndices.length > 0) {
                    const lastIdx = tbtactionIndices[tbtactionIndices.length - 1];
                    for (let i = lastIdx + 1; i < Math.min(lastIdx + 10, lines.length); i++) {
                        const line = lines[i].trim();
                        if (line.includes('[CompilerGenerated]')) {
                            if (i + 1 < lines.length) {
                                const nextLine = lines[i + 1].trim();
                                if (nextLine.startsWith('private bool <') && nextLine.includes('k__BackingField;')) {
                                    const offsetMatch = nextLine.match(/0x[0-9A-Fa-f]+/);
                                    if (offsetMatch) {
                                        const fieldMatch = nextLine.match(/<(\w+)>/);
                                        results.push({
                                            label: 'IsFiring',
                                            offset: offsetMatch[0],
                                            class: 'Player',
                                            typedef: 'N/A',
                                            line: `[CompilerGenerated]\nprivate bool <${fieldMatch ? fieldMatch[1] : 'Unknown'}>k__BackingField; // ${offsetMatch[0]}`,
                                            type: 'bool',
                                            field: `<${fieldMatch ? fieldMatch[1] : 'Unknown'}>k__BackingField`
                                        });
                                        break;
                                    }
                                }
                            }
                        }
                    }
                }

                // --- Player_IsDead ---
                const deadPattern = /\/\/\s*Namespace:\s*COW\.GamePlay.*?internal\s+abstract\s+class\s+AttackableEntity\s*:.*?TypeDefIndex:\s*\d+\s*\{([^}]*)\}/s;
                const deadMatch = content.match(deadPattern);
                if (deadMatch) {
                    const classBody = deadMatch[1];
                    const boolMatch = classBody.match(/private\s+bool\s+(\w+);\s*\/\/\s*(0x[0-9A-Fa-f]+)/);
                    if (boolMatch) {
                        results.push({
                            label: 'Player_IsDead',
                            offset: boolMatch[2],
                            class: 'AttackableEntity',
                            typedef: 'N/A',
                            line: `private bool ${boolMatch[1]}; // ${boolMatch[2]}`,
                            type: 'bool',
                            field: boolMatch[1]
                        });
                    }
                }

                // --- Player_Name ---
                for (let i = 0; i < lines.length; i++) {
                    if (lines[i].includes('public uint ServerGameMusicShootingIndex;')) {
                        if (i + 2 < lines.length) {
                            const targetLine = lines[i + 2].trim();
                            const offsetMatch = targetLine.match(/0x[0-9A-Fa-f]+/);
                            if (offsetMatch) {
                                const parts = targetLine.split(/\s+/);
                                if (parts.length >= 3) {
                                    const fieldName = parts[2].replace(';', '');
                                    results.push({
                                        label: 'Player_Name',
                                        offset: offsetMatch[0],
                                        class: 'Player',
                                        typedef: 'N/A',
                                        line: targetLine,
                                        type: 'string',
                                        field: fieldName
                                    });
                                    break;
                                }
                            }
                        }
                        break;
                    }
                }

                // --- XPose ---
                let classStart = -1;
                for (let idx = 0; idx < lines.length; idx++) {
                    if (lines[idx].includes('public class PlayerNetwork.') && lines[idx].includes('TypeDefIndex:')) {
                        classStart = idx;
                        break;
                    }
                }
                if (classStart !== -1) {
                    let braceLine = -1;
                    for (let idx = classStart; idx < lines.length; idx++) {
                        if (lines[idx].includes('{')) { braceLine = idx; break; }
                    }
                    if (braceLine !== -1) {
                        let braceCount = 0;
                        let endLine = -1;
                        for (let idx = braceLine; idx < lines.length; idx++) {
                            braceCount += (lines[idx].match(/{/g) || []).length;
                            braceCount -= (lines[idx].match(/}/g) || []).length;
                            if (braceCount === 0) { endLine = idx; break; }
                        }
                        if (endLine !== -1) {
                            const classBodyLines = lines.slice(braceLine + 1, endLine);
                            for (let i = 0; i < classBodyLines.length - 2; i++) {
                                const line1 = classBodyLines[i].trim();
                                const line2 = classBodyLines[i+1].trim();
                                const line3 = classBodyLines[i+2].trim();
                                if (!line1.startsWith('public Player.')) continue;
                                if (!line3.startsWith('public float ')) continue;
                                const offsetMatch = line2.match(/0x[0-9A-Fa-f]+/);
                                if (offsetMatch) {
                                    const fieldMatch = line2.match(/public\s+(\w+)\s+(\w+);/);
                                    results.push({
                                        label: 'XPose',
                                        offset: offsetMatch[0],
                                        class: 'PlayerNetwork',
                                        typedef: 'N/A',
                                        line: line2,
                                        type: fieldMatch ? fieldMatch[1] : 'Unknown',
                                        field: fieldMatch ? fieldMatch[2] : 'Unknown'
                                    });
                                    break;
                                }
                            }
                        }
                    }
                }

                // --- AimbotVisible (both methods) ---

// Helper: extract only the `class Player : AttackableEntity` block
function extractPlayerClassLines(lines) {
    let start = -1;
    for (let i = 0; i < lines.length; i++) {
        if (lines[i].includes('class Player : AttackableEntity')) {
            start = i;
            break;
        }
    }
    if (start === -1) return { start: -1, lines };

    let end = lines.length;
    for (let j = start + 1; j < lines.length; j++) {
        const s = lines[j].trim();
        if (s.startsWith('// Namespace:') ||
            (s.startsWith('class ') && !s.includes('Player'))) {
            end = j;
            break;
        }
    }
    return { start, lines: lines.slice(start, end) };
}

// Extract Player class slice
const { start: playerStart, lines: playerLines } = extractPlayerClassLines(lines);
console.log(`[AimbotVisible] Player class found at line ${playerStart + 1}, scanning ${playerLines.length} lines.`);

let found = false;

// ---- Method 1: ITransformNode count approach ----
let itransformCount = 0;
for (const line of playerLines) {
    const stripped = line.trim();
    if (stripped.startsWith('protected ITransformNode ')) {
        itransformCount++;
    } else if (itransformCount >= 6 && stripped.startsWith('protected Collider ')) {
        const offsetMatch = stripped.match(/0x[0-9A-Fa-f]+/);
        if (offsetMatch) {
            const fieldMatch = stripped.match(/protected Collider (\w+);/);
            results.push({
                label: 'AimbotVisible / Head-Collider',
                offset: offsetMatch[0],
                class: 'Player',
                typedef: 'N/A',
                line: stripped,
                type: 'Collider',
                field: fieldMatch ? fieldMatch[1] : 'Unknown'
            });
            found = true;
            console.log(`[AimbotVisible] Method 1 hit: ${fieldMatch ? fieldMatch[1] : '?'} @ ${offsetMatch[0]}`);
            break;
        }
    } else if (stripped &&
               !stripped.startsWith('protected ITransformNode ') &&
               !stripped.startsWith('protected Collider ')) {
        if (itransformCount < 6) itransformCount = 0;
    }
}

// ---- Method 2: fallback — anchor on NewPlayerAnimationSystemComponent, search backwards ----
if (!found) {
    let targetIndex = -1;
    for (let i = 0; i < playerLines.length; i++) {
        const stripped = playerLines[i].trim();
        if (stripped.startsWith('protected NewPlayerAnimationSystemComponent ')) {
            targetIndex = i;
            break;
        }
    }

    if (targetIndex > 0) {
        for (let i = targetIndex - 1; i >= 0; i--) {
            const stripped = playerLines[i].trim();
            if (stripped.startsWith('protected Collider ')) {
                const offsetMatch = stripped.match(/0x[0-9A-Fa-f]+/);
                if (offsetMatch) {
                    const fieldMatch = stripped.match(/protected Collider (\w+);/);
                    results.push({
                        label: 'AimbotVisible / Head-Collider',
                        offset: offsetMatch[0],
                        class: 'Player',
                        typedef: 'N/A',
                        line: stripped,
                        type: 'Collider',
                        field: fieldMatch ? fieldMatch[1] : 'Unknown'
                    });
                    found = true;
                    console.log(`[AimbotVisible] Method 2 hit: ${fieldMatch ? fieldMatch[1] : '?'} @ ${offsetMatch[0]}`);
                    break;
                }
            }
        }
    }
}

if (!found) {
    console.log('[AimbotVisible] Not found via either method.');
}
                // --- MainCameraTransform ---
                for (const line of lines) {
                    const stripped = line.trim();
                    if (stripped.includes('public Transform MainCameraTransform;')) {
                        const offsetMatch = stripped.match(/0x[0-9A-Fa-f]+/);
                        if (offsetMatch) {
                            results.push({
                                label: 'MainCameraTransform',
                                offset: offsetMatch[0],
                                class: 'Player',
                                typedef: 'N/A',
                                line: stripped,
                                type: 'Transform',
                                field: 'MainCameraTransform'
                            });
                            break;
                        }
                    }
                }

                // --- DictionaryEntities ---
                const dictPattern = /\/\/\s*Namespace:\s*COW\s*\n\s*internal\s+abstract\s+class\s+MatchGame\s*:\s*COWGameBase\s*\/\/\s*TypeDefIndex:\s*\d+\s*\n\{\s*\n\s*\/\/\s*Fields\s*\n.*?protected\s+Dictionary<uint,\s*ReplicationEntity>\s+m_ReplicationEntitis;\s*\/\/\s*(0x[0-9A-Fa-f]+)/s;
                const dictMatch = content.match(dictPattern);
                if (dictMatch) {
                    results.push({
                        label: 'DictionaryEntities',
                        offset: dictMatch[1],
                        class: 'MatchGame',
                        typedef: 'N/A',
                        line: `protected Dictionary<uint, ReplicationEntity> m_ReplicationEntitis; // ${dictMatch[1]}`,
                        type: 'Dictionary<uint, ReplicationEntity>',
                        field: 'm_ReplicationEntitis'
                    });
                }

                // --- sAim1 / IS_FIRING ---
                if (tbtactionIndices.length > 0) {
                    const lastIdx = tbtactionIndices[tbtactionIndices.length - 1];
                    for (let i = lastIdx + 1; i < Math.min(lastIdx + 10, lines.length); i++) {
                        const line = lines[i].trim();
                        if (line.includes('[CompilerGenerated]')) {
                            if (i + 1 < lines.length) {
                                const nextLine = lines[i + 1].trim();
                                if (nextLine.startsWith('private bool <') && nextLine.includes('k__BackingField;')) {
                                    const offsetMatch = nextLine.match(/0x[0-9A-Fa-f]+/);
                                    if (offsetMatch) {
                                        const fieldMatch = nextLine.match(/<(\w+)>/);
                                        results.push({
                                            label: 'sAim1 / IS_FIRING',
                                            offset: offsetMatch[0],
                                            class: 'Player',
                                            typedef: 'N/A',
                                            line: `[CompilerGenerated]\nprivate bool <${fieldMatch ? fieldMatch[1] : 'Unknown'}>k__BackingField; // ${offsetMatch[0]}`,
                                            type: 'bool',
                                            field: `<${fieldMatch ? fieldMatch[1] : 'Unknown'}>k__BackingField`
                                        });
                                        break;
                                    }
                                }
                            }
                        }
                    }
                }

                // --- sAim2 / weaponinfo ---
                for (let i = 0; i < lines.length; i++) {
                    if (lines[i].includes('public float m_MaxAngleX;')) {
                        if (i + 5 < lines.length) {
                            const target = lines[i + 5].trim();
                            const offsetMatch = target.match(/0x[0-9A-Fa-f]+/);
                            if (offsetMatch) {
                                const fieldMatch = target.match(/private\s+(\w+)\s+(\w+);/);
                                results.push({
                                    label: 'sAim2 / weaponinfo',
                                    offset: offsetMatch[0],
                                    class: 'Player',
                                    typedef: 'N/A',
                                    line: target,
                                    type: fieldMatch ? fieldMatch[1] : 'Unknown',
                                    field: fieldMatch ? fieldMatch[2] : 'Unknown'
                                });
                                break;
                            }
                        }
                        break;
                    }
                }

                // --- sAim3 / guntipposition ---
                for (let i = 0; i < lines.length; i++) {
                    if (!lines[i].includes('// Namespace: COW.GamePlay')) continue;
                    let classLine = -1;
                    for (let j = i+1; j < Math.min(i+5, lines.length); j++) {
                        if (lines[j].includes('public class') && lines[j].includes('ObjectPoolCallbackBase') && lines[j].includes('TypeDefIndex:')) {
                            classLine = j;
                            break;
                        }
                    }
                    if (classLine === -1) continue;
                    let braceLine2 = -1;
                    for (let j = classLine; j < lines.length; j++) {
                        if (lines[j].includes('{')) { braceLine2 = j; break; }
                    }
                    if (braceLine2 === -1) continue;
                    let braceCount2 = 0;
                    let endLine2 = -1;
                    for (let j = braceLine2; j < lines.length; j++) {
                        braceCount2 += (lines[j].match(/{/g) || []).length;
                        braceCount2 -= (lines[j].match(/}/g) || []).length;
                        if (braceCount2 === 0) { endLine2 = j; break; }
                    }
                    if (endLine2 === -1) continue;
                    const classBody2 = lines.slice(braceLine2 + 1, endLine2);
                    const cleanBody = classBody2.map(ln => ln.trim()).filter(ln => ln);
                    let skipClass = false;
                    for (const firstLine of cleanBody.slice(0, 3)) {
                        if (firstLine.startsWith('public uint ')) { skipClass = true; break; }
                    }
                    if (skipClass) continue;
                    if (cleanBody.length >= 8) {
                        const target = cleanBody[7];
                        const offsetMatch = target.match(/0x[0-9A-Fa-f]+/);
                        if (offsetMatch) {
                            const fieldMatch = target.match(/public Vector3 (\w+);/);
                            results.push({
                                label: 'sAim3 / guntipposition',
                                offset: offsetMatch[0],
                                class: 'ObjectPoolCallbackBase',
                                typedef: 'N/A',
                                line: target,
                                type: 'Vector3',
                                field: fieldMatch ? fieldMatch[1] : 'Vector3_4th'
                            });
                            break;
                        }
                    }
                }

                // --- sAim4 / bullet_hit ---
                for (let i = 0; i < lines.length; i++) {
                    if (!lines[i].includes('// Namespace: COW.GamePlay')) continue;
                    let classLine = -1;
                    for (let j = i+1; j < Math.min(i+5, lines.length); j++) {
                        if (lines[j].includes('public class') && lines[j].includes('ObjectPoolCallbackBase') && lines[j].includes('TypeDefIndex:')) {
                            classLine = j;
                            break;
                        }
                    }
                    if (classLine === -1) continue;
                    let braceLine2 = -1;
                    for (let j = classLine; j < lines.length; j++) {
                        if (lines[j].includes('{')) { braceLine2 = j; break; }
                    }
                    if (braceLine2 === -1) continue;
                    let braceCount2 = 0;
                    let endLine2 = -1;
                    for (let j = braceLine2; j < lines.length; j++) {
                        braceCount2 += (lines[j].match(/{/g) || []).length;
                        braceCount2 -= (lines[j].match(/}/g) || []).length;
                        if (braceCount2 === 0) { endLine2 = j; break; }
                    }
                    if (endLine2 === -1) continue;
                    const classBody2 = lines.slice(braceLine2 + 1, endLine2);
                    const cleanBody = classBody2.map(ln => ln.trim()).filter(ln => ln);
                    let skipClass = false;
                    for (const firstLine of cleanBody.slice(0, 3)) {
                        if (firstLine.startsWith('public uint ')) { skipClass = true; break; }
                    }
                    if (skipClass) continue;
                    if (cleanBody.length >= 8) {
                        const target = cleanBody[6];
                        const offsetMatch = target.match(/0x[0-9A-Fa-f]+/);
                        if (offsetMatch) {
                            const fieldMatch = target.match(/public Vector3 (\w+);/);
                            results.push({
                                label: 'sAim4 / bullet_hit',
                                offset: offsetMatch[0],
                                class: 'ObjectPoolCallbackBase',
                                typedef: 'N/A',
                                line: target,
                                type: 'Vector3',
                                field: fieldMatch ? fieldMatch[1] : 'Vector3_4th'
                            });
                            break;
                        }
                    }
                }

                // --- FixedDeltaTime ---
                const fdtPattern = /public\s+class\s+TimeService.*?TypeDefIndex:\s*\d+\s*\{[^}]*private\s+float\s+m_FixedDeltaTime;\s*\/\/\s*(0x[0-9A-Fa-f]+)/s;
                const fdtMatch = content.match(fdtPattern);
                if (fdtMatch) {
                    results.push({
                        label: 'FixedDeltaTime',
                        offset: fdtMatch[1],
                        class: 'TimeService',
                        typedef: 'N/A',
                        line: `private float m_FixedDeltaTime; // ${fdtMatch[1]}`,
                        type: 'float',
                        field: 'm_FixedDeltaTime'
                    });
                }

                // --- pomba ---
                if (tbtactionIndices.length > 0) {
                    const lastIdx = tbtactionIndices[tbtactionIndices.length - 1];
                    for (let i = lastIdx + 1; i < Math.min(lastIdx + 10, lines.length); i++) {
                        const line = lines[i].trim();
                        if (line.includes('[CompilerGenerated]')) {
                            if (i + 1 < lines.length) {
                                const nextLine = lines[i + 1].trim();
                                if (nextLine.startsWith('private bool <') && nextLine.includes('k__BackingField;')) {
                                    const offsetMatch = nextLine.match(/0x[0-9A-Fa-f]+/);
                                    if (offsetMatch) {
                                        const fieldMatch = nextLine.match(/<(\w+)>/);
                                        results.push({
                                            label: 'pomba',
                                            offset: offsetMatch[0],
                                            class: 'Player',
                                            typedef: 'N/A',
                                            line: `[CompilerGenerated]\nprivate bool <${fieldMatch ? fieldMatch[1] : 'Unknown'}>k__BackingField; // ${offsetMatch[0]}`,
                                            type: 'bool',
                                            field: `<${fieldMatch ? fieldMatch[1] : 'Unknown'}>k__BackingField`
                                        });
                                        break;
                                    }
                                }
                            }
                        }
                    }
                }

                // --- InSnowSlideWayDashing ---
                const snowPattern = /internal\s+class\s+Player.*?TypeDefIndex:\s*\d+\s*\{[^}]*public\s+bool\s+InSnowSlideWayDashing;\s*\/\/\s*(0x[0-9A-Fa-f]+)/s;
                const snowMatch = content.match(snowPattern);
                if (snowMatch) {
                    results.push({
                        label: 'InSnowSlideWayDashing',
                        offset: snowMatch[1],
                        class: 'Player',
                        typedef: 'N/A',
                        line: `public bool InSnowSlideWayDashing; // ${snowMatch[1]}`,
                        type: 'bool',
                        field: 'InSnowSlideWayDashing'
                    });
                }

                // --- GameTimer ---
                const gtPattern = /\/\/\s*Namespace:\s*GCommon.*?public\s+class\s+TimeService\s*\/\/\s*TypeDefIndex:\s*\d+\s*\n\{\s*\n\s*\/\/\s*Fields\s*\n.*?private\s+float\s+m_DeltaTime;\s*\/\/\s*(0x[0-9A-Fa-f]+)/s;
                const gtMatch = content.match(gtPattern);
                if (gtMatch) {
                    results.push({
                        label: 'GameTimer',
                        offset: gtMatch[1],
                        class: 'TimeService',
                        typedef: 'N/A',
                        line: `private float m_DeltaTime; // ${gtMatch[1]}`,
                        type: 'float',
                        field: 'm_DeltaTime'
                    });
                }

                // --- ViewMatrix ---
                // const vmPattern = /\/\/\s*Namespace:\s*UnityEngine\.UIElements.*?internal\s+abstract\s+class\s+BaseRuntimePanel\s*:\s*Panel\s*\/\/\s*TypeDefIndex:\s*\d+\s*\n\{\s*\n.*?internal\s+Matrix4x4\s+panelToWorld;\s*\/\/\s*(0x[0-9A-Fa-f]+)/s;
                // const vmMatch = content.match(vmPattern);
                // if (vmMatch) {
                //     results.push({
                //         label: 'ViewMatrix',
                //         offset: vmMatch[1],
                //         class: 'BaseRuntimePanel',
                //         typedef: 'N/A',
                //         line: `internal Matrix4x4 panelToWorld; // ${vmMatch[1]}`,
                //         type: 'Matrix4x4',
                //         field: 'panelToWorld'
                //     });
                // }

                

                // --- BONES: Head, LeftWrist, Root, Spine, Hip, RightCalf, LeftCalf, RightFoot, LeftFoot, RightWrist, LeftHand, LeftShoulder, RightShoulder, RightWristJoint, LeftWristJoint, LeftElbow, RightElbow ---
                // const boneLabels = [
                //     { label: 'Head', offset: 2 },
                //     { label: 'RightHand', offset: 1 },
                //     { label: 'Spine', offset: 4 },
                //     { label: 'Neck', offset: 4 },          // ✅ NEW — same offset as Spine
                //     { label: 'Hip', offset: 3 },
                //     { label: 'Root', offset: 7 },
                //     { label: 'RightCalf', offset: 8 },
                //     { label: 'LeftCalf', offset: 9 },
                //     { label: 'RightFoot', offset: 10 },
                //     { label: 'LeftFoot', offset: 11 },
                //     { label: 'RightWrist', offset: 12 },
                //     { label: 'LeftHand', offset: 13 },
                //     { label: 'LeftShoulder', offset: 15 },
                //     { label: 'RightShoulder', offset: 16 },
                //     { label: 'RightWristJoint', offset: 17 },
                //     { label: 'LeftWristJoint', offset: 18 },
                //     { label: 'RightElbow', offset: 19 },
                //     { label: 'LeftElbow', offset: 20 }
                // ];

                const boneLabels = [
    { label: 'Head', offset: 2 },
    { label: 'Neck', offset: 4 },

    { label: 'RightShoulder', offset: 17 },
    { label: 'LeftShoulder', offset: 16 },

    { label: 'RightElbow', offset: 19 },
    { label: 'LeftElbow', offset: 20 },

    { label: 'RightWrist', offset: 17 },
    { label: 'LeftWrist', offset: 18 },

    { label: 'RightHand', offset: 1 },
    { label: 'LeftHand', offset: 13 },

    { label: 'Hip', offset: 3 },
    { label: 'Groin', offset: 6 },

    { label: 'RightAnkle', offset: 11 },
    { label: 'LeftAnkle', offset: 10 },

    { label: 'RightFoot', offset: 13 },
    { label: 'LeftFoot', offset: 12 },

    { label: 'Root', offset: 7 },
    { label: 'RootBone', offset: 8 }
];
                for (let i = 0; i < lines.length; i++) {
                    const stripped = lines[i].trim();
                    if (stripped.startsWith('protected FollowCamera ')) {
                        for (const bone of boneLabels) {
                            if (i + bone.offset < lines.length) {
                                const target = lines[i + bone.offset].trim();
                                const offsetMatch = target.match(/0x[0-9A-Fa-f]+/);
                                if (offsetMatch) {
                                    const fieldMatch = target.match(/protected\s+(\w+)\s+(\w+);/);
                                    results.push({
                                        label: bone.label,
                                        category: 'Bones',
                                        offset: offsetMatch[0],
                                        class: 'Player',
                                        typedef: 'N/A',
                                        line: target,
                                        type: fieldMatch ? fieldMatch[1] : 'Unknown',
                                        field: fieldMatch ? fieldMatch[2] : 'Unknown'
                                    });
                                }
                            }
                        }
                        break;
                    }
                }

                // --- Player_ShadowBase ---
                for (const line of lines) {
                    const stripped = line.trim();
                    if (stripped.startsWith('public PlayerNetwork.') && stripped.includes('m_ShadowState;')) {
                        const offsetMatch = stripped.match(/0x[0-9A-Fa-f]+/);
                        if (offsetMatch) {
                            const fieldMatch = stripped.match(/public PlayerNetwork\.(\w+)\s+m_ShadowState;/);
                            results.push({
                                label: 'Player_ShadowBase',
                                offset: offsetMatch[0],
                                class: 'PlayerNetwork',
                                typedef: 'N/A',
                                line: stripped,
                                type: `PlayerNetwork.${fieldMatch ? fieldMatch[1] : 'Unknown'}`,
                                field: 'm_ShadowState'
                            });
                            break;
                        }
                    }
                }

                // ==========================================
                // 🆕 WEAPON SKIN MAP - PlayerNetwork Class
                // Find first SortedList<uint, uint> in PlayerNetwork
                // ==========================================
                let inPlayerNetwork = false;
                let classDepth = 0;
                let sortedListFound = false;
                
                for (let i = 0; i < lines.length; i++) {
                    const line = lines[i];
                    
                    // Check if we're entering PlayerNetwork class
                    if (line.includes('internal class PlayerNetwork : Player,') ||
                        line.includes('internal class PlayerNetwork :')) {
                        inPlayerNetwork = true;
                        classDepth = 1; // Start counting braces after the class declaration
                        // Find the opening brace
                        for (let j = i + 1; j < lines.length; j++) {
                            if (lines[j].includes('{')) {
                                classDepth = 1;
                                break;
                            }
                        }
                        continue;
                    }
                    
                    if (inPlayerNetwork) {
                        // Count braces to track class scope
                        const openBraces = (line.match(/{/g) || []).length;
                        const closeBraces = (line.match(/}/g) || []).length;
                        classDepth += openBraces - closeBraces;
                        
                        // Check if we've left the class (back to depth 0)
                        if (classDepth <= 0) {
                            inPlayerNetwork = false;
                            continue;
                        }
                        
                        // Look for SortedList<uint, uint> declaration
                        if (!sortedListFound &&
                            (line.includes('private SortedList<uint, uint>') ||
                             line.includes('private SortedList< uint, uint >') ||
                             line.includes('SortedList<uint, uint>'))) {
                            
                            const offsetMatch = line.match(/0x[0-9A-Fa-f]+/);
                            if (offsetMatch) {
                                const fieldMatch = line.match(/private\s+SortedList<\s*uint\s*,\s*uint\s*>\s+(\w+);/);
                                const fieldName = fieldMatch ? fieldMatch[1] : 'WeaponSkinMap';
                                
                                results.push({
                                    label: 'WeaponSkinMap',
                                    offset: offsetMatch[0],
                                    class: 'PlayerNetwork',
                                    typedef: 'N/A',
                                    line: line.trim(),
                                    type: 'SortedList<uint, uint>',
                                    field: fieldName
                                });
                                sortedListFound = true;
                                break;
                            }
                        }
                    }
                }
                                // ==========================================
                // 🆕 UNLIMITED AMMO - PlayerAttributes Class
                // ==========================================
                let foundUnlimitedAmmo = false;
                let foundPlayerAttributes = false;
                let foundTalentWeapon = false;
                let compilerGeneratedCount = 0;

                for (let i = 0; i < lines.length; i++) {
                    const line = lines[i].trim();
                    
                    // Check if we are in PlayerAttributes class
                    if (line.includes('internal class PlayerAttributes') && 
                        (i > 0 && lines[i-1].includes('// Namespace: COW.GamePlay'))) {
                        foundPlayerAttributes = true;
                        continue;
                    }
                    
                    if (foundPlayerAttributes) {
                        // Look for TalentWeaponAmmoClip
                        if (line.includes('public int TalentWeaponAmmoClip;')) {
                            foundTalentWeapon = true;
                            continue;
                        }
                        
                        // After finding TalentWeaponAmmoClip, count [CompilerGenerated]
                        if (foundTalentWeapon) {
                            if (line.includes('[CompilerGenerated]')) {
                                compilerGeneratedCount++;
                            }
                            
                            // After 3 [CompilerGenerated], get the next line (Unlimited Ammo)
                            if (compilerGeneratedCount === 3) {
                                if (i + 1 < lines.length) {
                                    const targetLine = lines[i + 1].trim();
                                    const offsetMatch = targetLine.match(/0x[0-9A-Fa-f]+/);
                                    if (offsetMatch) {
                                        const fieldMatch = targetLine.match(/private\s+(\w+)\s+<(\w+)>k__BackingField;/);
                                        const fieldType = fieldMatch ? fieldMatch[1] : 'bool';
                                        const fieldName = fieldMatch ? `<${fieldMatch[2]}>k__BackingField` : 'Unknown';
                                        
                                        results.push({
                                            label: 'UnlimitedAmmo',
                                            offset: offsetMatch[0],
                                            class: 'PlayerAttributes',
                                            typedef: 'N/A',
                                            line: targetLine,
                                            type: fieldType,
                                            field: fieldName
                                        });
                                        foundUnlimitedAmmo = true;
                                        break;
                                    }
                                }
                            }
                        }
                    }
                }

                // --- swapweapon (v1.0 + v1.1 dual-method) ---
const playerPattern2 = /internal\s+class\s+Player\s*:.*?TypeDefIndex:\s*(\d+)\s*\{([^}]*)\}/s;
const playerMatch2 = content.match(playerPattern2);
if (playerMatch2) {
    const classBody2 = playerMatch2[2];
    const lines2 = classBody2.split('\n');
    
    let swapFound = false;
    
    for (let i = 0; i < lines2.length && !swapFound; i++) {
        if (!lines2[i].includes('public const float RECOVER_FROM_HIT_FLY_INTERVAL')) continue;
        
        // ====================================================
        // 🔹 METHOD v1.0 — OLD STRUCTURE
        // RECOVER_FROM_HIT_FLY_INTERVAL
        //   +1: HitFlyInfo
        //   +2: private bool
        //   +3: private float   ← TARGET (swapweapon)
        // ====================================================
        if (i + 3 < lines2.length &&
            lines2[i + 1].includes('HitFlyInfo') &&
            lines2[i + 2].includes('private bool') &&
            lines2[i + 3].includes('private float')) {
            
            const offsetMatch = lines2[i + 3].match(/0x[0-9A-Fa-f]+/);
            if (offsetMatch) {
                results.push({
                    label: 'swapweapon',
                    offset: offsetMatch[0],
                    class: 'Player',
                    typedef: 'N/A',
                    line: lines2[i + 3].trim(),
                    type: 'float',
                    field: 'swapweapon'
                });
                swapFound = true;
                continue;
            }
        }
        
        // ====================================================
        // 🔹 METHOD v1.1 — NEW STRUCTURE
        // RECOVER_FROM_HIT_FLY_INTERVAL
        //   +1: HitFlyInfo
        //   +2: private bool
        //   +3: private bool
        //   +4: private float
        //   +5: private float   ← TARGET (swapweapon / Fast Swap)
        // ====================================================
        if (i + 5 < lines2.length &&
            lines2[i + 1].includes('HitFlyInfo') &&
            lines2[i + 2].includes('private bool') &&
            lines2[i + 3].includes('private bool') &&
            lines2[i + 4].includes('private float') &&
            lines2[i + 5].includes('private float')) {
            
            const offsetMatch = lines2[i + 5].match(/0x[0-9A-Fa-f]+/);
            if (offsetMatch) {
                const fieldMatch = lines2[i + 5].match(/private\s+float\s+(\w+);/);
                results.push({
                    label: 'swapweapon',
                    offset: offsetMatch[0],
                    class: 'Player',
                    typedef: 'N/A',
                    line: lines2[i + 5].trim(),
                    type: 'float',
                    field: fieldMatch ? fieldMatch[1] : 'swapweapon'
                });
                swapFound = true;
                continue;
            }
        }
    }
}

                for (let i = 0; i < lines.length; i++) {
                    if (lines[i].includes('public uint weaponSkinLobbyWeaponID;')) {
                        const offsetMatch = lines[i].match(/0x[0-9A-Fa-f]+/);
                        if (offsetMatch) {
                            results.push({
                                label: 'WeaponID',
                                offset: offsetMatch[0],
                                class: 'Player',
                                typedef: 'N/A',
                                line: lines[i].trim(),
                                type: 'uint',
                                field: 'weaponSkinLobbyWeaponID'
                            });
                        }
                        break;
                    }
                }
                

                // ==========================================
                // 🆕 FIRE INTERVAL - PlayerAttributes Class
                // Find 'public float GrenadeThrowSpeedScale;' then get the 3rd line after it
                // ==========================================
                let foundGrenadeThrowSpeedScale = false;
                let grenadeThrowLineIndex = -1;

                for (let i = 0; i < lines.length; i++) {
                    const line = lines[i].trim();
                    
                    // Check if we are in PlayerAttributes class
                    if (line.includes('internal class PlayerAttributes') && 
                        (i > 0 && lines[i-1].includes('// Namespace: COW.GamePlay'))) {
                        foundGrenadeThrowSpeedScale = false;
                        grenadeThrowLineIndex = -1;
                        continue;
                    }
                    
                    // Find the line with 'public float GrenadeThrowSpeedScale;'
                    if (line.includes('public float GrenadeThrowSpeedScale;')) {
                        foundGrenadeThrowSpeedScale = true;
                        grenadeThrowLineIndex = i;
                        continue;
                    }
                    
                    // After finding GrenadeThrowSpeedScale, get the 3rd line after it
                    if (foundGrenadeThrowSpeedScale && grenadeThrowLineIndex !== -1) {
                        // Check if current line is exactly 3 lines after the GrenadeThrowSpeedScale line
                        if (i === grenadeThrowLineIndex + 3) {
                            const targetLine = lines[i].trim();
                            const offsetMatch = targetLine.match(/0x[0-9A-Fa-f]+/);
                            if (offsetMatch) {
                                const fieldMatch = targetLine.match(/private\s+(\w+)\s+(\w+);/);
                                if (fieldMatch) {
                                    results.push({
                                        label: 'FireInterval',
                                        offset: offsetMatch[0],
                                        class: 'PlayerAttributes',
                                        typedef: 'N/A',
                                        line: targetLine,
                                        type: fieldMatch[1],
                                        field: fieldMatch[2]
                                    });
                                }
                                foundGrenadeThrowSpeedScale = false; // Stop after finding
                                break;
                            }
                        }
                    }
                }
                                // --- ProfileInfo (holder field) ---
                const profileInfoPattern = /protected\s+BaseProfileInfo\s+(\w+);\s*\/\/\s*(0x[0-9A-Fa-f]+)/;
                const profileInfoMatch = content.match(profileInfoPattern);
                if (profileInfoMatch) {
                    const before = content.substring(0, profileInfoMatch.index);
                    const classDeclRegex = /(?:public|internal)\s+(?:abstract\s+|sealed\s+|partial\s+)*class\s+(\w+)[^/\n]*\/\/\s*TypeDefIndex:\s*(\d+)/g;
                    let className = 'Unknown';
                    let typedef = 'N/A';
                    let cm;
                    while ((cm = classDeclRegex.exec(before)) !== null) {
                        className = cm[1];
                        typedef = cm[2];
                    }
                    results.push({
                        label: 'ProfileInfo',
                        offset: profileInfoMatch[2],
                        class: className,
                        typedef: typedef,
                        line: `protected BaseProfileInfo ${profileInfoMatch[1]}; // ${profileInfoMatch[2]}`,
                        type: 'BaseProfileInfo',
                        field: profileInfoMatch[1]
                    });
                }

                // --- BaseProfileInfo fields: Level, Rank, RankPoint ---
                let baseProfileInfoIdx = -1;
                let baseProfileInfoTypedef = 'N/A';
                for (let i = 0; i < lines.length; i++) {
                    if (lines[i].includes('public class BaseProfileInfo') && lines[i].includes('TypeDefIndex:')) {
                        baseProfileInfoIdx = i;
                        const tm = lines[i].match(/TypeDefIndex:\s*(\d+)/);
                        if (tm) baseProfileInfoTypedef = tm[1];
                        break;
                    }
                }
                if (baseProfileInfoIdx !== -1) {
                    let baseBraceLine = -1;
                    for (let j = baseProfileInfoIdx; j < lines.length; j++) {
                        if (lines[j].includes('{')) { baseBraceLine = j; break; }
                    }
                    if (baseBraceLine !== -1) {
                        let depth = 0, baseEndLine = -1;
                        for (let j = baseBraceLine; j < lines.length; j++) {
                            depth += (lines[j].match(/{/g) || []).length;
                            depth -= (lines[j].match(/}/g) || []).length;
                            if (depth === 0 && j > baseBraceLine) { baseEndLine = j; break; }
                        }
                        if (baseEndLine !== -1) {
                            const baseBody = lines.slice(baseBraceLine + 1, baseEndLine).join('\n');

                            const levelMatch = baseBody.match(/public\s+uint\s+Level;\s*\/\/\s*(0x[0-9A-Fa-f]+)/);
                            if (levelMatch) results.push({
                                label: 'Level', offset: levelMatch[1],
                                class: 'BaseProfileInfo', typedef: baseProfileInfoTypedef,
                                line: `public uint Level; // ${levelMatch[1]}`,
                                type: 'uint', field: 'Level'
                            });

                            const rankMatch = baseBody.match(/public\s+int\s+Rank;\s*\/\/\s*(0x[0-9A-Fa-f]+)/);
                            if (rankMatch) results.push({
                                label: 'Rank', offset: rankMatch[1],
                                class: 'BaseProfileInfo', typedef: baseProfileInfoTypedef,
                                line: `public int Rank; // ${rankMatch[1]}`,
                                type: 'int', field: 'Rank'
                            });

                            const rankPointMatch = baseBody.match(/public\s+int\s+RankPoint;\s*\/\/\s*(0x[0-9A-Fa-f]+)/);
                            if (rankPointMatch) results.push({
                                label: 'RankPoint', offset: rankPointMatch[1],
                                class: 'BaseProfileInfo', typedef: baseProfileInfoTypedef,
                                line: `public int RankPoint; // ${rankPointMatch[1]}`,
                                type: 'int', field: 'RankPoint'
                            });
                        }
                    }
                }

                return results;
            }

            // ============ Expected Offsets for Missing Detection ============
            const expectedOffsets = {
                'StaticClass': { pattern: 'private float shb5.*0x5C', class: 'Unknown', manual: 'Search for "private float shb5; // 0x5C"' },
                'WeaponData': { pattern: 'private const int.*999999', class: 'COW.GamePlay', manual: 'Search for "999999" in the file' },
                'Weapon': { pattern: 'ActiveUISightingWeapon', class: 'Player', manual: 'In Player class, search for "ActiveUISightingWeapon"' },
                'PlayerAttributes': { pattern: 'PlayerAttributes', class: 'Player', manual: 'In Player class, search for "PlayerAttributes"' },
                'FollowCamera': { pattern: 'protected FollowCamera', class: 'Player', manual: 'In Player class, search for "protected FollowCamera"' },
                'AimRotation': { pattern: 'Quaternion.*k__BackingField', class: 'Player', manual: 'Search for [CompilerGenerated] + private Quaternion k__BackingField' },
                'NoReload': { pattern: 'public bool ShootNoReload', class: 'Unknown', manual: 'Search for "public bool ShootNoReload"' },
                'WeaponRecoil': {
    pattern: 'public class MultiLineFireConfig',
    class: 'Unknown',
    manual: 'Find "public class MultiLineFireConfig // TypeDefIndex:", go back 2 type declarations, verify field order (private AttackableEntity, skip, private Transform), then go back 2 more declarations and take its first field: private float <name>; // 0xC (noRecoil).'
},
                             'GlueWallCount': {
    pattern: 'public SafeReference<uint> PersonalShopUpgrade;',
    class: 'Player',
    manual: 'In Player class, find "public SafeReference<uint> PersonalShopUpgrade; // 0x1390", then scan BACKWARDS for sequence: private float → private int (GlueWallCount) → private float → private bool. Expected: HOAIACCBAPC @ 0x12AC. Skip [CompilerGenerated] / comments.'
},
                'CurrentBehaviour / CurrentObserver': { pattern: 'protected.*Dictionary<.*, int>', class: 'Unknown', manual: '4 protected lines, 4th has Dictionary<..., int>' },
                'ObserverPlayer': { pattern: 'private Player.*k__BackingField', class: 'Unknown', manual: 'k__BackingField; followed by private Player' },
                'MatchStatus': { pattern: 'private bool.*protected.*\\..*protected GameObject', class: 'Unknown', manual: 'private bool, protected TYPE.TYPE, protected GameObject' },
                'LocalPlayer': { pattern: 'protected GameObject.*protected Player', class: 'Unknown', manual: 'protected GameObject followed by protected Player' },
                'CurrentMatch': { pattern: 'protected.*m_Match', class: 'MatchGame', manual: 'In MatchGame class, protected m_Match' },
                'Camera / MainCamera': { pattern: 'private Camera m_mainCamera', class: 'VehicleMarkController', manual: 'In VehicleMarkController, private Camera m_mainCamera' },
                'Player_Data': { pattern: 'public static Player.*HudPetSkillCDAnimEvt', class: 'Player', manual: '4 public static Player.* lines' },
                'Avatar': { pattern: 'internal IUmaAvatar', class: 'AvatarManager', manual: 'In AvatarManager, internal IUmaAvatar' },
                'AvatarManager': { pattern: 'protected AvatarManager', class: 'Player', manual: 'In Player class, protected AvatarManager' },
                'ShadowState': { pattern: 'public PlayerNetwork.*m_ShadowState', class: 'PlayerNetwork', manual: 'In PlayerNetwork, public PlayerNetwork.* m_ShadowState' },
                'Avatar_Data': { pattern: 'public uint avatarId', class: 'UIPresetAgentBubbleController', manual: 'UIPresetAgentBubbleController class with public uint avatarId' },
                'Avatar_Data_IsTeam': { pattern: 'public bool isTeammate', class: 'UMAData', manual: 'In UMAData, public bool isTeammate' },
                'Avatar_IsVisible': { pattern: 'private bool IsVisible', class: 'UmaAvatarSimple', manual: 'In UmaAvatarSimple, private bool IsVisible' },
                'IsFiring': { pattern: 'private bool <.*>k__BackingField.*TBTAction', class: 'Player', manual: 'Last protected TBTAction -> backing field' },
                'Player_IsDead': { pattern: 'private bool.*AttackableEntity', class: 'AttackableEntity', manual: 'In AttackableEntity, private bool' },
                'Player_Name': { pattern: 'public uint ServerGameMusicShootingIndex', class: 'Player', manual: 'Find ServerGameMusicShootingIndex, 2 lines below' },
                'XPose': { pattern: 'public Player\\..*public float', class: 'PlayerNetwork', manual: 'In PlayerNetwork nested class, between Player.* and float' },
                'AimbotVisible / Head-Collider': { pattern: 'protected ITransformNode.*protected Collider', class: 'Player', manual: '6 ITransformNode lines then protected Collider' },
                'MainCameraTransform': { pattern: 'public Transform MainCameraTransform', class: 'Player', manual: 'In Player class, public Transform MainCameraTransform' },
                'DictionaryEntities': { pattern: 'Dictionary<uint,\\s*ReplicationEntity>', class: 'MatchGame', manual: 'In MatchGame, Dictionary<uint, ReplicationEntity>' },
                'sAim1 / IS_FIRING': { pattern: 'private bool <.*>k__BackingField', class: 'Player', manual: 'Same as IsFiring' },
                'sAim2 / weaponinfo': { pattern: 'public float m_MaxAngleX', class: 'Player', manual: 'Find m_MaxAngleX, 5 lines below' },
                'sAim3 / guntipposition': { pattern: 'public Vector3.*ObjectPoolCallbackBase', class: 'ObjectPoolCallbackBase', manual: 'ObjectPoolCallbackBase 8th field' },
                'sAim4 / bullet_hit': { pattern: 'public Vector3.*ObjectPoolCallbackBase', class: 'ObjectPoolCallbackBase', manual: 'ObjectPoolCallbackBase 7th field' },
                'FixedDeltaTime': { pattern: 'private float m_FixedDeltaTime', class: 'TimeService', manual: 'In TimeService, private float m_FixedDeltaTime' },
                'pomba': { pattern: 'private bool <.*>k__BackingField', class: 'Player', manual: 'Same as IsFiring' },
                'InSnowSlideWayDashing': { pattern: 'public bool InSnowSlideWayDashing', class: 'Player', manual: 'In Player, public bool InSnowSlideWayDashing' },
                'GameTimer': { pattern: 'private float m_DeltaTime', class: 'TimeService', manual: 'In TimeService (GCommon), private float m_DeltaTime' },
                // 'ViewMatrix': { pattern: 'internal Matrix4x4 panelToWorld', class: 'BaseRuntimePanel', manual: 'In BaseRuntimePanel, internal Matrix4x4 panelToWorld' },
                'Player_ShadowBase': { pattern: 'public PlayerNetwork.*m_ShadowState', class: 'PlayerNetwork', manual: 'In PlayerNetwork, public PlayerNetwork.* m_ShadowState' },
                'UnlimitedAmmo': {
                    pattern: 'public int TalentWeaponAmmoClip.*CompilerGenerated.*CompilerGenerated.*CompilerGenerated',
                    class: 'PlayerAttributes',
                    manual: 'In PlayerAttributes class, find "public int TalentWeaponAmmoClip;", then count 3 "[CompilerGenerated]" lines and get the next line (private bool backing field at 0xE0).'
                },
                'FireInterval': {
                    pattern: 'public float GrenadeThrowSpeedScale;',
                    class: 'PlayerAttributes',
                    manual: 'In PlayerAttributes class, find "public float GrenadeThrowSpeedScale;" then take the 3rd line after it (private float MMLNIJOPFLA; // 0x188)'
                },
                'WeaponSkinMap': {
                    pattern: 'SortedList<uint, uint>',
                    class: 'PlayerNetwork',
                    manual: 'In PlayerNetwork class, find the first SortedList<uint, uint> field. This is used for WeaponSkinMap offset.'
                },
                'swapweapon': {
                    pattern: 'public const float RECOVER_FROM_HIT_FLY_INTERVAL',
                    class: 'Player',
                    manual: 'In Player class, find "public const float RECOVER_FROM_HIT_FLY_INTERVAL", then check next 3 lines for HitFlyInfo, private bool, private float'
                },
                'WeaponID': {
                    pattern: 'public uint weaponSkinLobbyWeaponID',
                    class: 'Player',
                    manual: 'Search for "public uint weaponSkinLobbyWeaponID" in the file'
                },
                                'WeaponID': {
                    pattern: 'public uint weaponSkinLobbyWeaponID',
                    class: 'Player',
                    manual: 'Search for "public uint weaponSkinLobbyWeaponID" in the file'
                },
                'ProfileInfo': {
                    pattern: 'protected BaseProfileInfo',
                    class: 'Unknown',
                    manual: 'Search for "protected BaseProfileInfo GFBBIPJFPAD; // 0x1A74"'
                },
                'Level': {
                    pattern: 'public uint Level;',
                    class: 'BaseProfileInfo',
                    manual: 'In BaseProfileInfo class, find "public uint Level; // 0x14".'
                },
                'Rank': {
                    pattern: 'public int Rank;',
                    class: 'BaseProfileInfo',
                    manual: 'In BaseProfileInfo class, find "public int Rank; // 0x58" (marked "-BR").'
                },
                'RankPoint': {
                    pattern: 'public int RankPoint;',
                    class: 'BaseProfileInfo',
                    manual: 'In BaseProfileInfo class, find "public int RankPoint; // 0x5C" (marked "-BRPoints").'
                },
                             'IsGod': {
    pattern: 'protected bool ... private ResourceID ... private bool ... private float',
    class: 'Player',
    manual: 'In Player class, find sequence: "protected bool <name>; // 0x...", "private ResourceID <name>; // 0x...", "private bool <name>; // 0xBC4" (IsGod), "private float <name>; // 0xBC8" (GodEndTime). Skip [CompilerGenerated].'
},
             'GodEndTime': {
    pattern: 'protected bool ... private ResourceID ... private bool ... private float',
    class: 'Player',
    manual: 'Same sequence as IsGod. IsGod = private bool (0xBC4), GodEndTime = next private float (0xBC8). Anchor: "public float ActionWinterLandDeerStartTime; // 0xB38".'
},
             'isFemale': {
    pattern: 'public bool recyling; //',
    class: 'Player',
    manual: 'Find "public bool recyling; //" then first "private bool <AnyWord>k__BackingField; // 0x..." in next 8 lines'
},
             'TimeToSkydiving': {
    pattern: 'public bool Is3PStopFire_WaitingChangeClipAnim',
    class: 'Player',
    manual: 'In Player class, find "public bool Is3PStopFire_WaitingChangeClipAnim; // 0xAD4", then next "private float <name>; // 0x..." (e.g. DGBEEJAFMNJ @ 0xAE0).'
},
             'BagPackHidden': {
    pattern: 'public bool Is3PStopFire_WaitingChangeClipAnim',
    class: 'Player',
    manual: 'In Player class, find "public bool Is3PStopFire_WaitingChangeClipAnim; // 0xAD4", then next "private bool <name>; // 0x..." (e.g. FLFEJCPALLD @ 0xAE4).'
},
             'LootTransformComponent': {
    pattern: 'private LTransform lTransform; //',
    class: 'LEntity',
    manual: 'Search for "private LTransform lTransform; // 0x..."'
},
             'LootPickupList': {
    pattern: 'protected List<',
    class: 'LevelContainerBase',
    manual: 'Find "public class LevelContainerBase : BaseLevelObject, IPVSItemActive //" then first "protected List<...> ...; // 0x..." in class body'
},
             'LootPickupListAlt': {
    pattern: 'protected List<',
    class: 'Unknown',
    manual: 'Same field name as LootPickupList (JHAHAGDOAHJ) but different offset (e.g. 0xC4). Search for "protected List<...> JHAHAGDOAHJ; // 0x..."'
},
            };

             const primitiveTypes = new Set([
                'int', 'float', 'bool', 'uint', 'byte', 'char', 'long', 'ulong',
                'short', 'ushort', 'double', 'decimal', 'string', 'object', 'void'
            ]);
