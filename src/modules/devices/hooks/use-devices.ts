import {
  type UndefinedInitialDataOptions,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import deviceService from "../services/device-service";
import { useEffect } from "react";
import type { Device } from "../data/schema";
import type { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";
import { ConfigQuery } from "@/modules/shared/types/config-query";

export const useDevices = (
  params?: FirebaseParamsQuery<Device>,
  config?: ConfigQuery<Device[]>
) =>
  useQuery({
    queryKey: ["devices"],
    queryFn: deviceService.getAll,
    //   staleTime: 1000 * 60 * 60,
    ...config,
  });

export const useDepartmentDevices = (
  id: string,
  config?: ConfigQuery<Device[]>
) =>
  useQuery({
    queryKey: ["department-devices", id],
    queryFn: () => deviceService.getByDepartment(id),
    //   staleTime: 1000 * 60 * 60,
    ...config,
  });

export const useCountDevices = (
  params?: FirebaseParamsQuery<Device>,
  config?: ConfigQuery<number>
) =>
  useQuery({
    queryKey: ["devices-count"],
    queryFn: () => deviceService.getCount(params),
    staleTime: 1000 * 60 * 60,
    ...config,
  });

export const useDevice = (id: string, config?: ConfigQuery<Device>) =>
  useQuery({
    queryKey: ["devices", id],
    queryFn: () => deviceService.getById(id),
    //  staleTime: 1000 * 60 * 60,
    ...config,
  });

export const useDeviceRealtime = (id: string) => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const unsubscribe = deviceService.getByIdRealtime(id, (data) => {
      if (!data) return;
      queryClient.setQueryData(["devices", id], data);
    });

    return () => unsubscribe?.();
  }, [id]);

  return;
};
