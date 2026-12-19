import { PostConfirmationTriggerEvent, Context } from "aws-lambda";
import { CognitoIdentityProviderClient, AdminUpdateUserAttributesCommand } from "@aws-sdk/client-cognito-identity-provider";
import { DynamoDBDocument } from "@aws-sdk/lib-dynamodb";
import { randomUUID } from "node:crypto";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";

export const handler = async (event: PostConfirmationTriggerEvent, _: Context) => {
    const email = event.request.userAttributes.email;
    const name = event.request.userAttributes.name;
    const id = randomUUID();

    const client = new DynamoDBClient({ region: "us-east-2" });
    const dynamo = DynamoDBDocument.from(client);

    await dynamo.put({
        TableName: "usuarios",
        Item: { id, name, email  } ,
    });

    const cognitoClient = new CognitoIdentityProviderClient({ region: "us-east-2" });
    const command = new AdminUpdateUserAttributesCommand({
        UserAttributes: [
            {
                Name: "custom:userId", 
                Value: id
            }
        ],
        Username: event.userName,
        UserPoolId: event.userPoolId
    });

    await cognitoClient.send(command)

    return event;
};