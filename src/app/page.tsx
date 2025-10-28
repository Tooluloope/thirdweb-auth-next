"use client";
import type { NextPage } from "next";
import { ConnectButton, useActiveAccount, useSendTransaction, useContractEvents } from "thirdweb/react";
import { client, contract } from "../lib/client";
import { ecosystemWallet } from "thirdweb/wallets";
import { mintTo } from "thirdweb/extensions/erc721";
import Link from "next/link";

const wallets = [ecosystemWallet("ecosystem.test-ecosystem-wallet", {
  partnerId: process.env.NEXT_PUBLIC_PARTNER_ID
})]



const ConnectButtonPage: NextPage = () => {
  const { mutate: sendTransaction, status, error } = useSendTransaction();
  const account = useActiveAccount();
  const to = account?.address as `0x${string}` | undefined;

  const { data: events, isLoading, isFetching, isPending } = useContractEvents({
    contract,
    enabled: !!account?.address,
  });

  console.log("Events:", events, {
    isFetching, isPending
  });

  const onClick = async () => {
    if (!to) return;

    const transaction = mintTo({
      contract,
      to,
      nft: {
        name: "My NFT",
        description: "This is my NFT",
        image: "https://example.com/image.png",
      },
    });
    sendTransaction(transaction);
  };

  return (

    <div
      style={
        {
          maxWidth: '500px',
          margin: "auto auto"
        }
      }

    >
      <ConnectButton
        client={client}
        wallets={wallets}
      />

      {account && <button onClick={onClick}>
        Send Transaction
      </button>}

      {account && <Link href='/leaderboard'>
        Go to Leaderboard
      </Link>}

      {status && <div>
        Transaction Status: {status} : {error && error.message}
      </div>}

      {isLoading ? <div>Loading events...</div> : (
        <div>
          <h3>Mint Events:</h3>
          {events?.map((event, index) => (
            <div key={index}>
              Token ID: {event.data.toString()} EventName: {event.eventName}
              <p>
                Address: {event.address}

              </p>


            </div>

          ))}
        </div>
      )}

    </div>
  );
};

export default ConnectButtonPage;
