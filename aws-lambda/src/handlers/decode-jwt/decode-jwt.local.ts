import { APIGatewayEvent, Context } from "aws-lambda";
import { handler } from "./decode-jwt";

const call = async () => {   
    return await handler({
        pathParameters: {
            id: "1",
        },
        headers: {
            Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30"
        }
    } as unknown as APIGatewayEvent, 
    {} as Context)
};

call().then((result) => console.log(result));