import type { AppRouteImplementation } from "@ts-rest/fastify";
import { UserManager } from "../../userManager";
import { ApiContract } from "../../../contract/contract";

export const dismissSuggestion: AppRouteImplementation<
  typeof ApiContract.dismissSuggestion
> = async ({ body, request }) => {
  const user = await UserManager.fromRequest(request);
  if (user === null) {
    return { status: 401, body: "Unauthorized" };
  }

  const dismissed = await user.dismissSuggestion(body.id);
  if (!dismissed) {
    return { status: 404, body: "Suggestion not found" };
  }

  return { status: 200, body: body.id };
};
