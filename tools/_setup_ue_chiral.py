# -*- coding: utf-8 -*-
"""_setup_ue_chiral.py — Scaffold UE 5.8 ChiralMirror C++ module + Niagara/GAS/EnhancedInput + 3 DataTables."""
from pathlib import Path
import shutil, subprocess, json

ROOT = Path(r"D:\Dps phaser projects\Chiral Mirror latest-ver-only")
FLUX_UE_TOOLS = Path(r"D:\Dps phaser projects\FluxWobble July 2025\tools\ue5")
TOOLS_UE = ROOT / "tools" / "ue5"
ue = ROOT / "ue5"

if FLUX_UE_TOOLS.exists() and not TOOLS_UE.exists():
    shutil.copytree(FLUX_UE_TOOLS, TOOLS_UE, dirs_exist_ok=True)

gen = TOOLS_UE / "new_ue_project.py"
if not (ue / "ChiralMirror.uproject").exists():
    subprocess.check_call([
        "python", str(gen), "--name", "ChiralMirror", "--engine", "5.8",
        "--out", str(ue), "--modeling",
        "--plugins", "Niagara", "EnhancedInput", "GameplayAbilities",
    ])
    nested = ue / "ChiralMirror"
    if (nested / "ChiralMirror.uproject").exists():
        for item in nested.iterdir():
            dest = ue / item.name
            if item.is_dir():
                shutil.copytree(item, dest, dirs_exist_ok=True)
            else:
                shutil.copy2(item, dest)
        shutil.rmtree(nested)
        print("flattened ChiralMirror.uproject")

up = ue / "ChiralMirror.uproject"
if up.exists():
    data = json.loads(up.read_text(encoding="utf-8"))
    want = ["Niagara", "EnhancedInput", "GameplayAbilities", "ModelingToolsEditorMode"]
    plugins = data.get("Plugins") or []
    names = {p.get("Name") for p in plugins}
    for n in want:
        if n not in names:
            plugins.append({"Name": n, "Enabled": True})
    data["Plugins"] = plugins
    up.write_text(json.dumps(data, indent="\t"), encoding="utf-8")

priv = ue / "Source" / "ChiralMirror" / "Private"
pub = ue / "Source" / "ChiralMirror" / "Public"
priv.mkdir(parents=True, exist_ok=True)
pub.mkdir(parents=True, exist_ok=True)

# Byte-identical C99 single-source chemistry kernel
shutil.copy2(ROOT / "tools" / "wasm" / "chiral_kernel.c", priv / "chiral_kernel.c")

(pub / "ChiralKernel.h").write_text(
"""#pragma once
#include <stdint.h>

extern "C" {
    int32_t cm_cip_rank(int32_t atom_id);
    int32_t cm_tetra_config_3d(
        int32_t id0, double x0, double y0, double z0,
        int32_t id1, double x1, double y1, double z1,
        int32_t id2, double x2, double y2, double z2,
        int32_t id3, double x3, double y3, double z3);
    int32_t cm_alkene_ez(int32_t left_top, int32_t left_bot, int32_t right_top, int32_t right_bot);
    int32_t cm_square_planar(int32_t ne, int32_t se, int32_t sw, int32_t nw);
    int32_t cm_dual_center_class(int32_t c1_cfg, int32_t c2_cfg, int32_t symmetric_ends);
    int32_t cm_protonation_charge(int32_t ph_bucket, int32_t pka_mode);
    int32_t cm_redox_state(int32_t current_state, int32_t step_dir);
    int32_t cm_chair_strain_x10(int32_t sub1_id, int32_t sub1_axial, int32_t sub2_id, int32_t sub2_axial);
    int32_t cm_eval_gate(int32_t gate_type, int32_t chiral_state, int32_t charge_state, int32_t is_meso);
    int32_t cm_eval_chain_ok(
        int32_t n_gates,
        int32_t g0, int32_t g1, int32_t g2, int32_t g3, int32_t g4, int32_t g5,
        int32_t in_chiral, int32_t in_charge, int32_t is_meso,
        int32_t want_chiral, int32_t check_charge, int32_t want_charge);
    int32_t cm_endless_score(int32_t streak, int32_t moves, int32_t used_hint, int32_t n_gates);
    int32_t cm_par_stars(int32_t moves, int32_t par_moves, int32_t used_hint, int32_t wrongs);
    int32_t cm_optical_angle_x10(int32_t chiral_state, int32_t is_meso, int32_t base_mag_x10);
    int32_t cm_total_levels(void);
    int32_t cm_act_for_level(int32_t level_id);
    int32_t cm_kernel_version(void);
}
""",
    encoding="utf-8",
)

(pub / "ChiralChemSubsystem.h").write_text(
"""#pragma once

#include "CoreMinimal.h"
#include "Subsystems/GameInstanceSubsystem.h"
#include "ChiralChemSubsystem.generated.h"

/** Single-source IUPAC CIP, 3D tetrahedral, E/Z alkene, square-planar, meso & chair kernel bridge. */
UCLASS()
class CHIRALMIRROR_API UChiralChemSubsystem : public UGameInstanceSubsystem
{
\tGENERATED_BODY()
public:
\tUFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 CipRank(int32 AtomId) const;
\tUFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 TetraConfig3D(
\t\tint32 Id0, FVector P0, int32 Id1, FVector P1, int32 Id2, FVector P2, int32 Id3, FVector P3) const;
\tUFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 AlkeneEZ(int32 LeftTop, int32 LeftBot, int32 RightTop, int32 RightBot) const;
\tUFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 SquarePlanar(int32 NE, int32 SE, int32 SW, int32 NW) const;
\tUFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 DualCenterClass(int32 C1Cfg, int32 C2Cfg, bool bSymmetricEnds) const;
\tUFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 ProtonationCharge(int32 PhBucket, int32 PkaMode) const;
\tUFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 RedoxState(int32 CurrentState, int32 StepDir) const;
\tUFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 ChairStrainX10(int32 Sub1Id, bool bSub1Axial, int32 Sub2Id, bool bSub2Axial) const;
\tUFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 EvalGate(int32 GateType, int32 ChiralState, int32 ChargeState, bool bIsMeso) const;
\tUFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 EvalChain(
\t\tconst TArray<int32>& Gates, int32 InChiral, int32 InCharge, bool bIsMeso,
\t\tint32 WantChiral, bool bCheckCharge, int32 WantCharge) const;
\tUFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 EndlessScore(int32 Streak, int32 Moves, bool bUsedHint, int32 GateCount) const;
\tUFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 ParStars(int32 Moves, int32 ParMoves, bool bUsedHint, int32 Wrongs) const;
\tUFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 OpticalAngleX10(int32 ChiralState, bool bIsMeso, int32 BaseMagX10) const;
\tUFUNCTION(BlueprintPure, Category="ChiralMirror|Kernel") int32 TotalLevels() const;
\tUFUNCTION(BlueprintPure, Category="ChiralMirror|Kernel") int32 ActForLevel(int32 LevelId) const;
\tUFUNCTION(BlueprintPure, Category="ChiralMirror|Kernel") int32 KernelVersion() const;
};
""",
    encoding="utf-8",
)

(priv / "ChiralChemSubsystem.cpp").write_text(
"""#include "ChiralChemSubsystem.h"
#include "ChiralKernel.h"

int32 UChiralChemSubsystem::CipRank(int32 AtomId) const { return cm_cip_rank(AtomId); }

int32 UChiralChemSubsystem::TetraConfig3D(
\tint32 Id0, FVector P0, int32 Id1, FVector P1, int32 Id2, FVector P2, int32 Id3, FVector P3) const
{
\treturn cm_tetra_config_3d(
\t\tId0, P0.X, P0.Y, P0.Z,
\t\tId1, P1.X, P1.Y, P1.Z,
\t\tId2, P2.X, P2.Y, P2.Z,
\t\tId3, P3.X, P3.Y, P3.Z);
}

int32 UChiralChemSubsystem::AlkeneEZ(int32 LeftTop, int32 LeftBot, int32 RightTop, int32 RightBot) const
{
\treturn cm_alkene_ez(LeftTop, LeftBot, RightTop, RightBot);
}

int32 UChiralChemSubsystem::SquarePlanar(int32 NE, int32 SE, int32 SW, int32 NW) const
{
\treturn cm_square_planar(NE, SE, SW, NW);
}

int32 UChiralChemSubsystem::DualCenterClass(int32 C1Cfg, int32 C2Cfg, bool bSymmetricEnds) const
{
\treturn cm_dual_center_class(C1Cfg, C2Cfg, bSymmetricEnds ? 1 : 0);
}

int32 UChiralChemSubsystem::ProtonationCharge(int32 PhBucket, int32 PkaMode) const
{
\treturn cm_protonation_charge(PhBucket, PkaMode);
}

int32 UChiralChemSubsystem::RedoxState(int32 CurrentState, int32 StepDir) const
{
\treturn cm_redox_state(CurrentState, StepDir);
}

int32 UChiralChemSubsystem::ChairStrainX10(int32 Sub1Id, bool bSub1Axial, int32 Sub2Id, bool bSub2Axial) const
{
\treturn cm_chair_strain_x10(Sub1Id, bSub1Axial ? 1 : 0, Sub2Id, bSub2Axial ? 1 : 0);
}

int32 UChiralChemSubsystem::EvalGate(int32 GateType, int32 ChiralState, int32 ChargeState, bool bIsMeso) const
{
\treturn cm_eval_gate(GateType, ChiralState, ChargeState, bIsMeso ? 1 : 0);
}

int32 UChiralChemSubsystem::EvalChain(
\tconst TArray<int32>& Gates, int32 InChiral, int32 InCharge, bool bIsMeso,
\tint32 WantChiral, bool bCheckCharge, int32 WantCharge) const
{
\tint32 G[6] = { 0, 0, 0, 0, 0, 0 };
\tconst int32 N = FMath::Min(6, Gates.Num());
\tfor (int32 i = 0; i < N; ++i) G[i] = Gates[i];
\treturn cm_eval_chain_ok(
\t\tN, G[0], G[1], G[2], G[3], G[4], G[5],
\t\tInChiral, InCharge, bIsMeso ? 1 : 0,
\t\tWantChiral, bCheckCharge ? 1 : 0, WantCharge);
}

int32 UChiralChemSubsystem::EndlessScore(int32 Streak, int32 Moves, bool bUsedHint, int32 GateCount) const
{
\treturn cm_endless_score(Streak, Moves, bUsedHint ? 1 : 0, GateCount);
}

int32 UChiralChemSubsystem::ParStars(int32 Moves, int32 ParMoves, bool bUsedHint, int32 Wrongs) const
{
\treturn cm_par_stars(Moves, ParMoves, bUsedHint ? 1 : 0, Wrongs);
}

int32 UChiralChemSubsystem::OpticalAngleX10(int32 ChiralState, bool bIsMeso, int32 BaseMagX10) const
{
\treturn cm_optical_angle_x10(ChiralState, bIsMeso ? 1 : 0, BaseMagX10);
}

int32 UChiralChemSubsystem::TotalLevels() const { return cm_total_levels(); }
int32 UChiralChemSubsystem::ActForLevel(int32 LevelId) const { return cm_act_for_level(LevelId); }
int32 UChiralChemSubsystem::KernelVersion() const { return cm_kernel_version(); }
""",
    encoding="utf-8",
)

(pub / "ChiralPolarimeterComponent.h").write_text(
"""#pragma once

#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "ChiralPolarimeterComponent.generated.h"

/** Polarimeter beamline component — queries chiral_kernel for optical rotation [alpha]_D. */
UCLASS(ClassGroup=(ChiralMirror), meta=(BlueprintSpawnableComponent))
class CHIRALMIRROR_API UChiralPolarimeterComponent : public UActorComponent
{
\tGENERATED_BODY()
public:
\tUChiralPolarimeterComponent();
\tUFUNCTION(BlueprintCallable, Category="ChiralMirror|Polarimeter") float MeasureOpticalRotation(int32 ChiralState, bool bIsMeso, float BaseMagnitudeDeg);
\tUFUNCTION(BlueprintPure, Category="ChiralMirror|Polarimeter") float GetLastRotationDeg() const { return LastRotationDeg; }
protected:
\tfloat LastRotationDeg = 0.0f;
};
""",
    encoding="utf-8",
)

(priv / "ChiralPolarimeterComponent.cpp").write_text(
"""#include "ChiralPolarimeterComponent.h"
#include "ChiralKernel.h"

UChiralPolarimeterComponent::UChiralPolarimeterComponent()
{
\tPrimaryComponentTick.bCanEverTick = false;
}

float UChiralPolarimeterComponent::MeasureOpticalRotation(int32 ChiralState, bool bIsMeso, float BaseMagnitudeDeg)
{
\tconst int32 MagX10 = FMath::RoundToInt(BaseMagnitudeDeg * 10.0f);
\tconst int32 RotX10 = cm_optical_angle_x10(ChiralState, bIsMeso ? 1 : 0, MagX10);
\tLastRotationDeg = static_cast<float>(RotX10) * 0.1f;
\treturn LastRotationDeg;
}
""",
    encoding="utf-8",
)

(pub / "ChiralGameplayTags.h").write_text(
"""#pragma once
#include "CoreMinimal.h"
#include "NativeGameplayTags.h"

UE_DECLARE_GAMEPLAY_TAG_EXTERN(TAG_Chiral_Mode_Tetrahedral);
UE_DECLARE_GAMEPLAY_TAG_EXTERN(TAG_Chiral_Mode_AlkeneEZ);
UE_DECLARE_GAMEPLAY_TAG_EXTERN(TAG_Chiral_Mode_SquarePlanar);
UE_DECLARE_GAMEPLAY_TAG_EXTERN(TAG_Chiral_Mode_DualCenter);
UE_DECLARE_GAMEPLAY_TAG_EXTERN(TAG_Chiral_Mode_ConformerChair);
UE_DECLARE_GAMEPLAY_TAG_EXTERN(TAG_Chiral_Gate_SN2Walden);
UE_DECLARE_GAMEPLAY_TAG_EXTERN(TAG_Chiral_Gate_Polarimeter);
""",
    encoding="utf-8",
)

(priv / "ChiralGameplayTags.cpp").write_text(
"""#include "ChiralGameplayTags.h"

UE_DEFINE_GAMEPLAY_TAG(TAG_Chiral_Mode_Tetrahedral, "Chiral.Mode.Tetrahedral");
UE_DEFINE_GAMEPLAY_TAG(TAG_Chiral_Mode_AlkeneEZ, "Chiral.Mode.AlkeneEZ");
UE_DEFINE_GAMEPLAY_TAG(TAG_Chiral_Mode_SquarePlanar, "Chiral.Mode.SquarePlanar");
UE_DEFINE_GAMEPLAY_TAG(TAG_Chiral_Mode_DualCenter, "Chiral.Mode.DualCenter");
UE_DEFINE_GAMEPLAY_TAG(TAG_Chiral_Mode_ConformerChair, "Chiral.Mode.ConformerChair");
UE_DEFINE_GAMEPLAY_TAG(TAG_Chiral_Gate_SN2Walden, "Chiral.Gate.SN2Walden");
UE_DEFINE_GAMEPLAY_TAG(TAG_Chiral_Gate_Polarimeter, "Chiral.Gate.Polarimeter");
""",
    encoding="utf-8",
)

# DataTables CSVs
dt = ue / "Content" / "DataTables"
dt.mkdir(parents=True, exist_ok=True)
atoms_csv = [
    "Name,Id,Symbol,CipRank,AtomicZ,Category",
    "H,0,H,10,1,Nonmetal", "D,1,D,15,1,Isotope", "CH3,2,CH3,60,6,Alkyl",
    "Et,3,CH2CH3,62,6,Alkyl", "C,4,R-Chain,64,6,Alkyl", "CCH,5,C#CH,67,6,Alkynyl",
    "Ph,6,Ph,68,6,Aromatic", "CN,7,CN,72,6,Nitrile", "CH2OH,8,CH2OH,74,6,Hydroxymethyl",
    "CHO,9,CHO,76,6,Carbonyl", "COOH,10,COOH,78,6,Carboxyl", "CF3,11,CF3,79,6,Fluoroalkyl",
    "CH2SH,12,CH2SH,80,6,Thiolmethyl", "NH2,13,NH2,85,7,Amino", "NO2,14,NO2,88,7,Nitro",
    "OH,15,OH,92,8,Hydroxyl", "OCH3,16,OCH3,95,8,Methoxy", "F,17,F,105,9,Halogen",
    "Mg2,18,Mg2+,120,12,Metal", "SH,19,SH,160,16,Thiol", "Cl,20,Cl,170,17,Halogen",
    "Fe3,21,Fe3+,260,26,Metal", "Co3,22,Co3+,270,27,Metal", "Cu2,23,Cu2+,290,29,Metal",
    "Zn2,24,Zn2+,300,30,Metal", "Br,25,Br,350,35,Halogen", "Ru2,26,Ru2+,440,44,Metal",
    "I,27,I,530,53,Halogen", "Pt2,28,Pt2+,780,78,Metal",
]
(dt / "DT_ChiralAtoms.csv").write_text("\n".join(atoms_csv) + "\n", encoding="utf-8")

levels_csv = ["Name,Level,Act,Mode"]
for i in range(1, 74):
    act = 1 if i<=10 else 2 if i<=20 else 3 if i<=30 else 4 if i<=40 else 5 if i<=50 else 6 if i<=62 else 7 if i<=72 else 8
    mode = "ENDLESS" if i==73 else ("SQUARE_PLANAR" if i in (36,38) else "ALKENE_EZ" if i in (43,45,46) else "CONFORMER_CHAIR" if i in (44,48,49) else "DUAL_CENTER" if 51<=i<=62 else "TETRA_3D")
    levels_csv.append(f"L{i:02d},{i},{act},{mode}")
(dt / "DT_ChiralLevels.csv").write_text("\n".join(levels_csv) + "\n", encoding="utf-8")

build = ue / "Source" / "ChiralMirror" / "ChiralMirror.Build.cs"
bt = build.read_text(encoding="utf-8")
if "CStandard" not in bt:
    bt = bt.replace(
        "PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs;",
        "PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs;\n\n"
        "\t\t// [v3.00] single-source chiral_kernel.c + Niagara/GAS/EnhancedInput dual-path\n"
        "\t\tCStandard = CStandardVersion.C99;\n"
        "\t\tCppStandard = CppStandardVersion.Cpp20;\n"
        "\t\tPublicDependencyModuleNames.AddRange(new string[] { \"Niagara\", \"EnhancedInput\", \"GameplayTags\", \"GameplayAbilities\" });",
    )
    build.write_text(bt, encoding="utf-8")

print("UE 5.8 ChiralMirror C++ module + DataTables ready!")
