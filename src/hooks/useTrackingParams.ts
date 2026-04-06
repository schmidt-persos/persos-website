import { getTrackingParams, type TrackingParams } from "@/lib/tracking";

export function useTrackingParams(): TrackingParams {
  return getTrackingParams();
}
