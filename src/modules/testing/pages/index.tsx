import { Button } from "@/components/ui/button";

import permissionsModuleService from "@/modules/permission-modules/services/permissions-module-service";
import permissionsService from "../../../modules/permissions/services/permissions-service";

import roleService from "@/modules/roles/services/role-service";
import { addDoc, collection } from "firebase/firestore";
import { FirebaseDB } from "@/firebase";
import { modulesMock } from "@/data/mockup/modules-mock";
import { permissionsMock } from "@/data/mockup/permissions-mock";
import { rolesMock } from "@/data/mockup/roles-mock";

const TestingPage = () => {
  /*   const ability = useAbility(); */

  /*   const permissionsQuery = usePermissions();
  const permissions = permissionsQuery.data;
  console.log("🚀 ~ TestingPage ~ permissions:", permissions);

  const permissionModules = usePermissionsModule();
  const permissionModule = permissionModules.data;
  console.log("🚀 ~ TestingPage ~ permissionModule:", permissionModule);

  const rolesQuery = useRoles();
  const roles = rolesQuery.data;
  console.log("🚀 ~ TestingPage ~ roles:", roles); */

  return (
    <div>
      {/*      <Button
        onClick={async () => {
          await addDoc(collection(FirebaseDB, "TEST"), {
            xd: Math.random(),
          });
        }}
      >
        ENVIAR NOTIFICAIONES
      </Button> */}
      {/*       <pre>{JSON.stringify(ability, null, 1)}</pre>
       */}

      <Button
        onClick={() => {
          permissionsMock.forEach((module) => {
            permissionsService.insertWithId(module);
          });
        }}
      >
        FILL PERMISSIONS
      </Button>
      <Button
        onClick={() => {
          rolesMock.forEach((module) => {
            roleService.insertWithId(module);
          });
        }}
      >
        FILL ROLES
      </Button>
      <Button
        onClick={() => {
          modulesMock.forEach((module) => {
            permissionsModuleService.insertWithId(module);
          });
        }}
      >
        FILL MODULES
      </Button>
    </div>
  );
};
export default TestingPage;
