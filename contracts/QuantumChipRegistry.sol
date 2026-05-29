// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721Enumerable.sol";

/**
 * @title QuantumChipRegistry
 * @dev Manages Quantum Silicon Chip purchases and NFT certificates
 * @notice Users purchase chips which are minted as NFT certificates
 */
contract QuantumChipRegistry is ERC721Enumerable, Ownable, ReentrancyGuard {
    
    enum ChipTier { NANO, EMBEDDED, COGNITIVE, NEURAL }

    struct ChipConfig {
        string name;
        uint256 price;
        uint256 hashPower;
        uint256 energyOutput;
        bool active;
    }

    struct UserChip {
        ChipTier tier;
        uint256 purchasedAt;
        bool active;
    }

    // State
    mapping(ChipTier => ChipConfig) public chipConfigs;
    mapping(uint256 => UserChip) public tokenChips;
    mapping(address => address) public referrers;
    mapping(address => uint256) public referralEarnings;
    
    uint256 private _tokenIdCounter;
    address public treasury;
    
    // Referral percentages (basis points: 1000 = 10%)
    uint256 public constant LEVEL1_REFERRAL = 1000; // 10%
    uint256 public constant LEVEL2_REFERRAL = 500;  // 5%
    uint256 public constant LEVEL3_REFERRAL = 250;  // 2.5%

    // Events
    event ChipPurchased(address indexed buyer, uint256 tokenId, ChipTier tier, uint256 price);
    event ReferralPaid(address indexed referrer, address indexed buyer, uint256 amount, uint256 level);
    event ChipConfigUpdated(ChipTier tier, uint256 price, bool active);
    event ReferrerSet(address indexed user, address indexed referrer);

    constructor(address _treasury) ERC721("Chandelier-64 Quantum Chip", "QC64") Ownable(msg.sender) {
        treasury = _treasury;
        
        // Initialize chip configs
        chipConfigs[ChipTier.NANO] = ChipConfig("Nano Silicon Chip", 0.1 ether, 100, 24, true);
        chipConfigs[ChipTier.EMBEDDED] = ChipConfig("Embedded Silicon Chip", 0.5 ether, 500, 120, true);
        chipConfigs[ChipTier.COGNITIVE] = ChipConfig("Cognitive Silicon Chip", 2 ether, 2000, 480, true);
        chipConfigs[ChipTier.NEURAL] = ChipConfig("Neural Quantum Core", 10 ether, 10000, 2400, true);
    }

    /**
     * @notice Purchase a quantum chip
     * @param tier The chip tier to purchase
     * @param referrer Optional referrer address
     */
    function purchaseChip(ChipTier tier, address referrer) external payable nonReentrant {
        ChipConfig memory config = chipConfigs[tier];
        require(config.active, "Chip tier not available");
        require(msg.value >= config.price, "Insufficient payment");

        // Set referrer if not already set
        if (referrer != address(0) && referrers[msg.sender] == address(0) && referrer != msg.sender) {
            referrers[msg.sender] = referrer;
            emit ReferrerSet(msg.sender, referrer);
        }

        // Distribute referral rewards
        _distributeReferrals(msg.sender, config.price);

        // Mint NFT
        _tokenIdCounter++;
        uint256 tokenId = _tokenIdCounter;
        _safeMint(msg.sender, tokenId);
        
        tokenChips[tokenId] = UserChip({
            tier: tier,
            purchasedAt: block.timestamp,
            active: true
        });

        emit ChipPurchased(msg.sender, tokenId, tier, config.price);

        // Refund excess payment
        if (msg.value > config.price) {
            payable(msg.sender).transfer(msg.value - config.price);
        }
    }

    function _distributeReferrals(address buyer, uint256 amount) internal {
        address level1 = referrers[buyer];
        if (level1 == address(0)) return;

        // Level 1: 10%
        uint256 reward1 = (amount * LEVEL1_REFERRAL) / 10000;
        payable(level1).transfer(reward1);
        referralEarnings[level1] += reward1;
        emit ReferralPaid(level1, buyer, reward1, 1);

        // Level 2: 5%
        address level2 = referrers[level1];
        if (level2 == address(0)) return;
        uint256 reward2 = (amount * LEVEL2_REFERRAL) / 10000;
        payable(level2).transfer(reward2);
        referralEarnings[level2] += reward2;
        emit ReferralPaid(level2, buyer, reward2, 2);

        // Level 3: 2.5%
        address level3 = referrers[level2];
        if (level3 == address(0)) return;
        uint256 reward3 = (amount * LEVEL3_REFERRAL) / 10000;
        payable(level3).transfer(reward3);
        referralEarnings[level3] += reward3;
        emit ReferralPaid(level3, buyer, reward3, 3);
    }

    // Admin functions
    function updateChipConfig(
        ChipTier tier, 
        uint256 price, 
        uint256 hashPower, 
        uint256 energyOutput, 
        bool active
    ) external onlyOwner {
        chipConfigs[tier].price = price;
        chipConfigs[tier].hashPower = hashPower;
        chipConfigs[tier].energyOutput = energyOutput;
        chipConfigs[tier].active = active;
        emit ChipConfigUpdated(tier, price, active);
    }

    function setTreasury(address _treasury) external onlyOwner {
        treasury = _treasury;
    }

    function withdrawToTreasury() external onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No balance to withdraw");
        payable(treasury).transfer(balance);
    }

    // View functions
    function getUserChips(address user) external view returns (uint256[] memory) {
        uint256 balance = balanceOf(user);
        uint256[] memory tokens = new uint256[](balance);
        for (uint256 i = 0; i < balance; i++) {
            tokens[i] = tokenOfOwnerByIndex(user, i);
        }
        return tokens;
    }

    function getChipDetails(uint256 tokenId) external view returns (UserChip memory) {
        return tokenChips[tokenId];
    }

    receive() external payable {}
}
