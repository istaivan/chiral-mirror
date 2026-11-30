#include "ChiralChemSubsystem.h"
#include "ChiralKernel.h"

int32 UChiralChemSubsystem::CipRank(int32 AtomId) const { return cm_cip_rank(AtomId); }

int32 UChiralChemSubsystem::TetraConfig3D(
	int32 Id0, FVector P0, int32 Id1, FVector P1, int32 Id2, FVector P2, int32 Id3, FVector P3) const
{
	return cm_tetra_config_3d(
		Id0, P0.X, P0.Y, P0.Z,
		Id1, P1.X, P1.Y, P1.Z,
		Id2, P2.X, P2.Y, P2.Z,
		Id3, P3.X, P3.Y, P3.Z);
}

int32 UChiralChemSubsystem::AlkeneEZ(int32 LeftTop, int32 LeftBot, int32 RightTop, int32 RightBot) const
{
	return cm_alkene_ez(LeftTop, LeftBot, RightTop, RightBot);
}

int32 UChiralChemSubsystem::SquarePlanar(int32 NE, int32 SE, int32 SW, int32 NW) const
{
	return cm_square_planar(NE, SE, SW, NW);
}

int32 UChiralChemSubsystem::DualCenterClass(int32 C1Cfg, int32 C2Cfg, bool bSymmetricEnds) const
{
	return cm_dual_center_class(C1Cfg, C2Cfg, bSymmetricEnds ? 1 : 0);
}

int32 UChiralChemSubsystem::ProtonationCharge(int32 PhBucket, int32 PkaMode) const
{
	return cm_protonation_charge(PhBucket, PkaMode);
}

int32 UChiralChemSubsystem::RedoxState(int32 CurrentState, int32 StepDir) const
{
	return cm_redox_state(CurrentState, StepDir);
}

int32 UChiralChemSubsystem::ChairStrainX10(int32 Sub1Id, bool bSub1Axial, int32 Sub2Id, bool bSub2Axial) const
{
	return cm_chair_strain_x10(Sub1Id, bSub1Axial ? 1 : 0, Sub2Id, bSub2Axial ? 1 : 0);
}

int32 UChiralChemSubsystem::EvalGate(int32 GateType, int32 ChiralState, int32 ChargeState, bool bIsMeso) const
{
	return cm_eval_gate(GateType, ChiralState, ChargeState, bIsMeso ? 1 : 0);
}

int32 UChiralChemSubsystem::EvalChain(
	const TArray<int32>& Gates, int32 InChiral, int32 InCharge, bool bIsMeso,
	int32 WantChiral, bool bCheckCharge, int32 WantCharge) const
{
	int32 G[6] = { 0, 0, 0, 0, 0, 0 };
	const int32 N = FMath::Min(6, Gates.Num());
	for (int32 i = 0; i < N; ++i) G[i] = Gates[i];
	return cm_eval_chain_ok(
		N, G[0], G[1], G[2], G[3], G[4], G[5],
		InChiral, InCharge, bIsMeso ? 1 : 0,
		WantChiral, bCheckCharge ? 1 : 0, WantCharge);
}

int32 UChiralChemSubsystem::EndlessScore(int32 Streak, int32 Moves, bool bUsedHint, int32 GateCount) const
{
	return cm_endless_score(Streak, Moves, bUsedHint ? 1 : 0, GateCount);
}

int32 UChiralChemSubsystem::ParStars(int32 Moves, int32 ParMoves, bool bUsedHint, int32 Wrongs) const
{
	return cm_par_stars(Moves, ParMoves, bUsedHint ? 1 : 0, Wrongs);
}

int32 UChiralChemSubsystem::OpticalAngleX10(int32 ChiralState, bool bIsMeso, int32 BaseMagX10) const
{
	return cm_optical_angle_x10(ChiralState, bIsMeso ? 1 : 0, BaseMagX10);
}

int32 UChiralChemSubsystem::TotalLevels() const { return cm_total_levels(); }
int32 UChiralChemSubsystem::ActForLevel(int32 LevelId) const { return cm_act_for_level(LevelId); }
int32 UChiralChemSubsystem::KernelVersion() const { return cm_kernel_version(); }
