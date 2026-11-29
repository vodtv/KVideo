// @ts-check
import { appRoot } from "@prisma/composer";
import kvideoService from "./service.mjs";

export default appRoot("kvideo", ({ provision }) => {
  provision(kvideoService);
});
