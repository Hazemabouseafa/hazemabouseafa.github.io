import { createHandler } from "../../../highspeed/handler.mjs";

export const config = { api: { bodyParser: false, responseLimit: false } };
let handle;
export default function highspeed(req, res) {
  handle ??= createHandler();
  return handle(req, res);
}
