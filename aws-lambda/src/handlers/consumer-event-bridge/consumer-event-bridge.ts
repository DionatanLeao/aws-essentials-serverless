import { EventBridgeEvent, Context } from "aws-lambda";
import { EventBridgeClient, PutEventsCommand } from "@aws-sdk/client-eventbridge";

export const handler = async (event: EventBridgeEvent<"compra-finalizada",
    { id: string, tipo: string, outroAtributo: string }>,
    _: Context) => {
    console.log(event);

    const client = new EventBridgeClient({ region: "us-east-2" });

    const command = new PutEventsCommand({
        Entries: [
            {
                Source: "app",
                DetailType: "compra-finalizada",
                Detail: JSON.stringify({
                    id: "any_id",
                    tipo: "online",
                    outroAtributo: "info"
                })
            }
        ]
    });

    await client.send(command);

    return { statusCode: 200 };
};