import { APIGatewayEvent, Context } from "aws-lambda";
import { jwtDecode } from "jwt-decode";

export const handler = async (event: APIGatewayEvent, _: Context) => {
    const token = event.headers.Authorization;

    const info = jwtDecode<{ email: string; "custom:userId": string }>(token!);

    console.log(info["custom:userId"]);
   
    return { statusCode: 200 };
};