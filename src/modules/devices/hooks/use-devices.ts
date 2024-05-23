import {
  type UndefinedInitialDataOptions,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import deviceService from "../services/device-service";
import { useEffect } from "react";
import type { Device } from "../data/schema";

export const useDevices = () =>
  useQuery({
    queryKey: ["devices"],
    queryFn: deviceService.getAll,
    //   staleTime: 1000 * 60 * 60,
  });

type Config = Omit<UndefinedInitialDataOptions<Device>, "queryKey" | "queryFn">;

export const useDevice = (id: string, config?: Config) =>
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
