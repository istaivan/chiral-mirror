#pragma once

#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "ChiralPolarimeterComponent.generated.h"

/** Polarimeter beamline component — queries chiral_kernel for optical rotation [alpha]_D. */
UCLASS(ClassGroup=(ChiralMirror), meta=(BlueprintSpawnableComponent))
class CHIRALMIRROR_API UChiralPolarimeterComponent : public UActorComponent
{
	GENERATED_BODY()
public:
	UChiralPolarimeterComponent();
	UFUNCTION(BlueprintCallable, Category="ChiralMirror|Polarimeter") float MeasureOpticalRotation(int32 ChiralState, bool bIsMeso, float BaseMagnitudeDeg);
	UFUNCTION(BlueprintPure, Category="ChiralMirror|Polarimeter") float GetLastRotationDeg() const { return LastRotationDeg; }
protected:
	float LastRotationDeg = 0.0f;
};
