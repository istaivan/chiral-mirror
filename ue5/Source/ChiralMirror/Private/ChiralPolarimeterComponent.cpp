#include "ChiralPolarimeterComponent.h"
#include "ChiralKernel.h"

UChiralPolarimeterComponent::UChiralPolarimeterComponent()
{
	PrimaryComponentTick.bCanEverTick = false;
}

float UChiralPolarimeterComponent::MeasureOpticalRotation(int32 ChiralState, bool bIsMeso, float BaseMagnitudeDeg)
{
	const int32 MagX10 = FMath::RoundToInt(BaseMagnitudeDeg * 10.0f);
	const int32 RotX10 = cm_optical_angle_x10(ChiralState, bIsMeso ? 1 : 0, MagX10);
	LastRotationDeg = static_cast<float>(RotX10) * 0.1f;
	return LastRotationDeg;
}
