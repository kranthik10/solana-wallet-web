import React, { useState } from 'react'
import { generateWallet } from '../wallet/generateWallet'

export function CreateWallet() {
    const [wallet, setWallet] = useState()

    const handleGenerate = async () => {
        const data = await generateWallet()
        setWallet(data)
    }

    return (
        <div>
            <button onClick={handleGenerate}>Create Wallet</button>

            {
                wallet && (
                    <div>
                        <p>Mnemonic: {wallet.mnemonic}</p>
                        <p>Public Key: {wallet.publicKey}</p>
                    </div>
                )
            }

        </div>
    )
}

