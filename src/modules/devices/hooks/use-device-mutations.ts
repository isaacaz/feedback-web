import { toast } from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Device, DeviceWithoutId } from "../data/schema";
import deviceService from "../services/device-service";
import { getError } from "@/modules/shared/lib/get-error";


/* export const useDeviceCreate = () => {
  const client = useQueryClient();

  const deviceCreateMutation = useMutation({
    mutationFn: () => {
      const deviceId = ExpoApplication.getAndroidId();
      const deviceName = ExpoDevice.deviceName ?? "Unknown";

      if (!department?.id) throw new Error("Department not found");

      const data: DeviceWithoutId = {
        name,
        idDepartment: department?.id,
        deviceId,
        deviceName,
        date: new Date(),
        idUser: "",
        status: "Pendiente",
      };

      return toast.promise(deviceService.create(data), {
        loading: "Creando dispositivo...",
        error: "Error",
        success: "Dispositivo creada exitosamente",
      });
    },
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["devices"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return deviceCreateMutation;
}; */

export const useDeviceUpdate = () => {
  const queryClient = useQueryClient();

  const deviceUpdateMutation = useMutation({
    mutationFn: (data: Partial<Device>) =>
      toast.promise(deviceService.update(data), {
        loading: "Actualizando dispositivo...",
        error: "Error",
        success: "Dispositivo actualizado exitosamente",
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["devices"],
      });
    },
    onMutate: async (data) => {
      await queryClient.cancelQueries({ queryKey: ["devices"] });
      const previousDevices = queryClient.getQueryData(["devices"]) as Device[];

      const newDevices = previousDevices?.map((device: Device) => {
        if (device.id === data.id) {
          return { ...device, ...data };
        }
        return device;
      });

      queryClient.setQueryData(["devices"], newDevices);
      return { previousDevices };
    },
    onError: (err, data, context) => {
      console.log("🚀 ~ useDeviceUpdate ~ err:", err)

      queryClient.setQueryData(["devices"], context?.previousDevices);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["devices"] });
    },

  });

  return deviceUpdateMutation;
};


export const useDeviceDelete = () => {
  const client = useQueryClient();

  const deviceDeleteMutation = useMutation({
    mutationFn: (id: string) =>
      toast.promise(deviceService.remove(id), {
        loading: "Eliminando dispositivo..",
        error: (e) => getError(e).msg,
        success: "Dispositivo  eliminado exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["devices"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return deviceDeleteMutation
};