// 用户中心系统
const userSystem = {
    // 用户数据
    currentUser: null,
    userPets: [],
    achievements: [],
    interactionHistory: [],
    
    // 初始化用户系统
    init() {
        this.loadUserData();
        this.setupEventListeners();
    },

    // 加载用户数据
    loadUserData() {
        const savedData = localStorage.getItem('petStoreUserData');
        if (savedData) {
            const data = JSON.parse(savedData);
            this.currentUser = data.user;
            this.userPets = data.pets || [];
            this.achievements = data.achievements || [];
            this.interactionHistory = data.history || [];
        } else {
            this.createUser();
        }
    },

    // 创建新用户
    createUser() {
        this.currentUser = {
            id: Date.now(),
            username: `宠物爱好者${Math.floor(Math.random() * 10000)}`,
            avatar: 'images/default-avatar.png',
            level: 1,
            experience: 0,
            coins: 100,
            joinDate: new Date().toISOString(),
            totalInteractions: 0
        };
        this.saveUserData();
    },

    // 保存用户数据
    saveUserData() {
        const data = {
            user: this.currentUser,
            pets: this.userPets,
            achievements: this.achievements,
            history: this.interactionHistory
        };
        localStorage.setItem('petStoreUserData', JSON.stringify(data));
    },

    // 设置事件监听器
    setupEventListeners() {
        // 这些将在HTML创建后设置
    },

    // 记录互动
    recordInteraction(petId, action, timestamp = Date.now()) {
        const interaction = {
            petId,
            action,
            timestamp,
            experience: this.getInteractionExp(action),
            coins: this.getInteractionCoins(action)
        };

        this.interactionHistory.push(interaction);
        this.currentUser.experience += interaction.experience;
        this.currentUser.coins += interaction.coins;
        this.currentUser.totalInteractions++;

        this.checkLevelUp();
        this.checkAchievements();
        this.saveUserData();
    },

    // 获取互动经验值
    getInteractionExp(action) {
        const expMap = {
            'feed': 10,
            'play': 15,
            'pet': 8,
            'sleep': 5
        };
        return expMap[action] || 5;
    },

    // 获取互动金币
    getInteractionCoins(action) {
        const coinMap = {
            'feed': 5,
            'play': 8,
            'pet': 3,
            'sleep': 2
        };
        return coinMap[action] || 2;
    },

    // 检查升级
    checkLevelUp() {
        const requiredExp = this.currentUser.level * 100;
        if (this.currentUser.experience >= requiredExp) {
            this.currentUser.level++;
            showNotification(`恭喜升级到 ${this.currentUser.level} 级！获得50金币奖励`, 'success');
            this.currentUser.coins += 50;
            this.unlockAchievement('level_up', `达到${this.currentUser.level}级`);
        }
    },

    // 检查成就
    checkAchievements() {
        // 互动次数成就
        if (this.currentUser.totalInteractions === 10) {
            this.unlockAchievement('first_10', '完成10次互动');
        }
        if (this.currentUser.totalInteractions === 50) {
            this.unlockAchievement('first_50', '完成50次互动');
        }
        if (this.currentUser.totalInteractions === 100) {
            this.unlockAchievement('interaction_master', '互动大师');
        }

        // 金币成就
        if (this.currentUser.coins >= 500) {
            this.unlockAchievement('coin_collector', '收集500金币');
        }
    },

    // 解锁成就
    unlockAchievement(id, description) {
        if (!this.achievements.find(a => a.id === id)) {
            this.achievements.push({
                id,
                description,
                unlockedAt: new Date().toISOString()
            });
            showNotification(`🏆 解锁成就：${description}`, 'success');
        }
    },

    // 获取用户统计
    getUserStats() {
        const petStats = {};
        this.interactionHistory.forEach(interaction => {
            if (!petStats[interaction.petId]) {
                petStats[interaction.petId] = { total: 0, actions: {} };
            }
            petStats[interaction.petId].total++;
            if (!petStats[interaction.petId].actions[interaction.action]) {
                petStats[interaction.petId].actions[interaction.action] = 0;
            }
            petStats[interaction.petId].actions[interaction.action]++;
        });

        return {
            totalInteractions: this.currentUser.totalInteractions,
            totalExperience: this.currentUser.experience,
            currentLevel: this.currentUser.level,
            totalCoins: this.currentUser.coins,
            achievementsCount: this.achievements.length,
            petInteractions: petStats,
            joinDate: this.currentUser.joinDate
        };
    }
};

// 成就系统数据
const achievementData = [
    {
        id: 'first_pet',
        name: '初次相遇',
        description: '选择第一个虚拟宠物',
        icon: 'fa-paw',
        rarity: 'common'
    },
    {
        id: 'first_10',
        name: '初学者',
        description: '完成10次互动',
        icon: 'fa-star',
        rarity: 'common'
    },
    {
        id: 'first_50',
        name: '熟练玩家',
        description: '完成50次互动',
        icon: 'fa-medal',
        rarity: 'uncommon'
    },
    {
        id: 'interaction_master',
        name: '互动大师',
        description: '完成100次互动',
        icon: 'fa-crown',
        rarity: 'rare'
    },
    {
        id: 'level_5',
        name: '中级训练师',
        description: '达到5级',
        icon: 'fa-graduation-cap',
        rarity: 'uncommon'
    },
    {
        id: 'level_10',
        name: '高级训练师',
        description: '达到10级',
        icon: 'fa-trophy',
        rarity: 'rare'
    },
    {
        id: 'coin_collector',
        name: '金币收藏家',
        description: '收集500金币',
        icon: 'fa-coins',
        rarity: 'rare'
    },
    {
        id: 'pet_collector',
        name: '宠物收藏家',
        description: '与所有6种宠物互动',
        icon: 'fa-heart',
        rarity: 'epic'
    }
];

// 渲染用户中心
function renderUserCenter() {
    const container = document.getElementById('userCenterContent');
    if (!container) return;

    const stats = userSystem.getUserStats();
    
    container.innerHTML = `
        <div class="user-profile">
            <div class="profile-header">
                <div class="avatar-container">
                    <img src="${userSystem.currentUser.avatar}" alt="用户头像" class="user-avatar">
                    <div class="level-badge">${userSystem.currentUser.level}</div>
                </div>
                <div class="profile-info">
                    <h2>${userSystem.currentUser.username}</h2>
                    <p class="join-date">加入时间：${new Date(userSystem.currentUser.joinDate).toLocaleDateString()}</p>
                    <div class="progress-container">
                        <div class="level-progress">
                            <span>${userSystem.currentUser.experience}/${userSystem.currentUser.level * 100} EXP</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${(userSystem.currentUser.experience % (userSystem.currentUser.level * 100)) / (userSystem.currentUser.level * 100) * 100}%"></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="user-stats">
                    <div class="stat-item">
                        <i class="fas fa-coins"></i>
                        <span>${userSystem.currentUser.coins}</span>
                    </div>
                    <div class="stat-item">
                        <i class="fas fa-heart"></i>
                        <span>${stats.totalInteractions}</span>
                    </div>
                    <div class="stat-item">
                        <i class="fas fa-trophy"></i>
                        <span>${stats.achievementsCount}</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="user-content-tabs">
            <button class="tab-btn active" onclick="switchTab('achievements')">
                <i class="fas fa-trophy"></i>
                成就
            </button>
            <button class="tab-btn" onclick="switchTab('statistics')">
                <i class="fas fa-chart-bar"></i>
                统计
            </button>
            <button class="tab-btn" onclick="switchTab('history')">
                <i class="fas fa-history"></i>
                历史
            </button>
        </div>

        <div class="tab-content">
            <div id="achievements-tab" class="tab-panel active">
                <h3>我的成就</h3>
                <div class="achievements-grid">
                    ${renderAchievements()}
                </div>
            </div>

            <div id="statistics-tab" class="tab-panel">
                <h3>互动统计</h3>
                ${renderStatistics(stats)}
            </div>

            <div id="history-tab" class="tab-panel">
                <h3>互动历史</h3>
                ${renderHistory()}
            </div>
        </div>
    `;
}

// 渲染成就
function renderAchievements() {
    return achievementData.map(achievement => {
        const unlocked = userSystem.achievements.find(a => a.id === achievement.id);
        const rarityColors = {
            common: '#10b981',
            uncommon: '#3b82f6', 
            rare: '#8b5cf6',
            epic: '#f59e0b'
        };

        return `
            <div class="achievement-card ${unlocked ? 'unlocked' : 'locked'}">
                <div class="achievement-icon" style="color: ${rarityColors[achievement.rarity]}">
                    <i class="fas ${achievement.icon}"></i>
                </div>
                <div class="achievement-info">
                    <h4>${achievement.name}</h4>
                    <p>${achievement.description}</p>
                    ${unlocked ? `<span class="unlock-date">解锁于 ${new Date(unlocked.unlockedAt).toLocaleDateString()}</span>` : '<span class="locked-status">未解锁</span>'}
                </div>
            </div>
        `;
    }).join('');
}

// 渲染统计信息
function renderStatistics(stats) {
    const petNames = ['小金', '阿拉斯加', '柯基', '柴犬', '哈士奇', '泰迪'];
    
    return `
        <div class="stats-overview">
            <div class="stat-card">
                <h4>总互动次数</h4>
                <span class="stat-number">${stats.totalInteractions}</span>
            </div>
            <div class="stat-card">
                <h4>总经验值</h4>
                <span class="stat-number">${stats.totalExperience}</span>
            </div>
            <div class="stat-card">
                <h4>当前等级</h4>
                <span class="stat-number">${stats.currentLevel}</span>
            </div>
            <div class="stat-card">
                <h4>金币总数</h4>
                <span class="stat-number">${stats.totalCoins}</span>
            </div>
        </div>

        <div class="pet-stats">
            <h4>各宠物互动次数</h4>
            ${petNames.map((name, index) => {
                const interactions = stats.petInteractions[index + 1]?.total || 0;
                return `
                    <div class="pet-stat-item">
                        <span>${name}</span>
                        <div class="mini-progress-bar">
                            <div class="progress-fill" style="width: ${Math.min(interactions / 10 * 100, 100)}%"></div>
                        </div>
                        <span>${interactions}</span>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

// 渲染互动历史
function renderHistory() {
    const recentHistory = userSystem.interactionHistory.slice(-20).reverse();
    
    if (recentHistory.length === 0) {
        return '<p class="no-history">暂无互动记录，快去和宠物互动吧！</p>';
    }

    return `
        <div class="history-list">
            ${recentHistory.map(item => {
                const pet = petsData.find(p => p.id === item.petId);
                const actionText = {
                    'feed': '喂食',
                    'play': '玩耍', 
                    'pet': '抚摸',
                    'sleep': '休息'
                }[item.action];

                return `
                    <div class="history-item">
                        <div class="history-info">
                            <span class="history-action">与 ${pet?.name || '宠物'} ${actionText}</span>
                            <span class="history-time">${new Date(item.timestamp).toLocaleString()}</span>
                        </div>
                        <div class="history-rewards">
                            <span class="exp-reward">+${item.experience} EXP</span>
                            <span class="coin-reward">+${item.coins} 金币</span>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

// 标签页切换
function switchTab(tabName) {
    // 更新标签按钮状态
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // 更新标签内容
    document.querySelectorAll('.tab-panel').forEach(panel => {
        panel.classList.remove('active');
    });
    document.getElementById(`${tabName}-tab`).classList.add('active');
}

// 初始化用户系统
document.addEventListener('DOMContentLoaded', function() {
    userSystem.init();
});