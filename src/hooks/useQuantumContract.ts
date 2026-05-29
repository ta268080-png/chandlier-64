'use client';

import { useAccount, useWriteContract, useReadContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther, type Address } from 'viem';
import { useState, useCallback } from 'react';

// Contract ABI (simplified for key functions)
const QUANTUM_CHIP_ABI = [
  {
    name: 'purchaseChip',
    type: 'function',
    stateMutability: 'payable',
    inputs: [
      { name: 'tier', type: 'uint8' },
      { name: 'referrer', type: 'address' },
    ],
    outputs: [],
  },
  {
    name: 'getUserChips',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'user', type: 'address' }],
    outputs: [{ name: '', type: 'uint256[]' }],
  },
  {
    name: 'chipConfigs',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: '', type: 'uint8' }],
    outputs: [
      { name: 'name', type: 'string' },
      { name: 'price', type: 'uint256' },
      { name: 'hashPower', type: 'uint256' },
      { name: 'energyOutput', type: 'uint256' },
      { name: 'active', type: 'bool' },
    ],
  },
  {
    name: 'referralEarnings',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: '', type: 'address' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
] as const;

// Contract address (deploy and update)
const CONTRACT_ADDRESS = (process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000') as Address;

const tierPrices: Record<number, string> = {
  0: '0.1',  // NANO
  1: '0.5',  // EMBEDDED
  2: '2.0',  // COGNITIVE
  3: '10.0', // NEURAL
};

export function useQuantumContract() {
  const { address, isConnected } = useAccount();
  const [purchaseStatus, setPurchaseStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');

  const { writeContract, data: txHash, isPending } = useWriteContract();
  
  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash: txHash,
  });

  // Read user's chips
  const { data: userChips } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: QUANTUM_CHIP_ABI,
    functionName: 'getUserChips',
    args: address ? [address] : undefined,
  });

  // Read referral earnings
  const { data: referralEarnings } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: QUANTUM_CHIP_ABI,
    functionName: 'referralEarnings',
    args: address ? [address] : undefined,
  });

  // Purchase chip
  const purchaseChip = useCallback(async (tier: number, referrer?: string) => {
    if (!isConnected || !address) {
      throw new Error('Wallet not connected');
    }

    setPurchaseStatus('pending');
    
    try {
      writeContract({
        address: CONTRACT_ADDRESS,
        abi: QUANTUM_CHIP_ABI,
        functionName: 'purchaseChip',
        args: [tier, (referrer || '0x0000000000000000000000000000000000000000') as Address],
        value: parseEther(tierPrices[tier] || '0.1'),
      });
      
      setPurchaseStatus('success');
    } catch (error) {
      setPurchaseStatus('error');
      throw error;
    }
  }, [isConnected, address, writeContract]);

  return {
    // State
    isConnected,
    address,
    purchaseStatus,
    isPending,
    isConfirming,
    isConfirmed,
    txHash,
    
    // Data
    userChips,
    referralEarnings,
    
    // Actions
    purchaseChip,
  };
}
