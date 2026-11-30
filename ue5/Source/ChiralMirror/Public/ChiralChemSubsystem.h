#pragma once

#include "CoreMinimal.h"
#include "Subsystems/GameInstanceSubsystem.h"
#include "ChiralChemSubsystem.generated.h"

/** Single-source IUPAC CIP, 3D tetrahedral, E/Z alkene, square-planar, meso & chair kernel bridge. */
UCLASS()
class CHIRALMIRROR_API UChiralChemSubsystem : public UGameInstanceSubsystem
{
	GENERATED_BODY()
public:
	UFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 CipRank(int32 AtomId) const;
	UFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 TetraConfig3D(
		int32 Id0, FVector P0, int32 Id1, FVector P1, int32 Id2, FVector P2, int32 Id3, FVector P3) const;
	UFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 AlkeneEZ(int32 LeftTop, int32 LeftBot, int32 RightTop, int32 RightBot) const;
	UFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 SquarePlanar(int32 NE, int32 SE, int32 SW, int32 NW) const;
	UFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 DualCenterClass(int32 C1Cfg, int32 C2Cfg, bool bSymmetricEnds) const;
	UFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 ProtonationCharge(int32 PhBucket, int32 PkaMode) const;
	UFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 RedoxState(int32 CurrentState, int32 StepDir) const;
	UFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 ChairStrainX10(int32 Sub1Id, bool bSub1Axial, int32 Sub2Id, bool bSub2Axial) const;
	UFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 EvalGate(int32 GateType, int32 ChiralState, int32 ChargeState, bool bIsMeso) const;
	UFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 EvalChain(
		const TArray<int32>& Gates, int32 InChiral, int32 InCharge, bool bIsMeso,
		int32 WantChiral, bool bCheckCharge, int32 WantCharge) const;
	UFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 EndlessScore(int32 Streak, int32 Moves, bool bUsedHint, int32 GateCount) const;
	UFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 ParStars(int32 Moves, int32 ParMoves, bool bUsedHint, int32 Wrongs) const;
	UFUNCTION(BlueprintCallable, Category="ChiralMirror|Chemistry") int32 OpticalAngleX10(int32 ChiralState, bool bIsMeso, int32 BaseMagX10) const;
	UFUNCTION(BlueprintPure, Category="ChiralMirror|Kernel") int32 TotalLevels() const;
	UFUNCTION(BlueprintPure, Category="ChiralMirror|Kernel") int32 ActForLevel(int32 LevelId) const;
	UFUNCTION(BlueprintPure, Category="ChiralMirror|Kernel") int32 KernelVersion() const;
};
