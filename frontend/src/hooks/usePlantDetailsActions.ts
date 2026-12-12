// src/hooks/usePlantDetailsActions.ts
// PlantDetails 가 쓰는 데이터 갱신 처리기를 한곳에 모아 Promise 를 돌려주는 형태로 제공한다.
import { useMemo } from "react";
import { Plant } from "../types/plant";

type MaybeAsync<T> = (value: T) => void | Promise<void>;

interface PlantDetailsHandlers {
  onUpdate?: MaybeAsync<Partial<Plant>>;
  onUpdateMeasurement?: MaybeAsync<any>;
  onUpdateDisease?: MaybeAsync<any>;
}

const toAsync =
  <T>(handler?: MaybeAsync<T>) =>
  (value: T): Promise<void> =>
    Promise.resolve(handler ? handler(value) : undefined);

export const usePlantDetailsActions = ({
  onUpdate,
  onUpdateMeasurement,
  onUpdateDisease,
}: PlantDetailsHandlers) => {
  const updatePlant = useMemo(() => toAsync(onUpdate), [onUpdate]);
  const updateMeasurement = useMemo(
    () => toAsync(onUpdateMeasurement),
    [onUpdateMeasurement]
  );
  const updateDisease = useMemo(
    () => toAsync(onUpdateDisease),
    [onUpdateDisease]
  );

  return { updatePlant, updateMeasurement, updateDisease };
};
