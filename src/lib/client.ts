import { createThirdwebClient, defineChain, getContract } from "thirdweb";

const clientId = process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID!;
const secretKey = process.env.THIRDWEB_SECRET_KEY;

export const client = createThirdwebClient(
  secretKey
    ? { secretKey }
    : {
        clientId,
      }
);

console.log("Initialized thirdweb client with ID:", clientId, "and secretKey:", secretKey ? "provided" : "not provided", "token address:", process.env.TOKEN_ADDRESS);


// to mint on my contract chain id is 80069 and address is 0x8146F2ad2A94732920530902B3e6455F40e5be47

export const contract = getContract({
  client,
  chain: defineChain(1),
  address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
});
