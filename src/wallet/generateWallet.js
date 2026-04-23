import * as bip39 from "bip39";
import { derivePath } from "ed25519-hd-key";
import { Keypair } from "@solana/web3.js";


export const generateWallet = async () => {

    const mnemonic = bip39.generateMnemonic();
    const seed = await bip39.mnemonicToSeed(mnemonic)

    const pasth = "m/44'/501'/0'/0'"
    const derivedSeed = derivePath(pasth, seed.toString("hex")).key;
    const keypair = Keypair.fromSeed(derivedSeed);

    return {
        mnemonic,
        publicKey: keypair.publicKey.toBase58()
    }


}