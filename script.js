// 宠物数据
const petsData = [
    {
        id: 1,
        name: "小金",
        breed: "金毛寻回犬",
        image: "images/golden-retriever.jpg",
        description: "金毛寻回犬是最受欢迎的家庭宠物之一，性格温和友善，智商排名犬类第四位，非常适合与儿童相处。原产于苏格兰，最初用于狩猎，现在是最受欢迎的家庭伴侣犬。",
        traits: ["友善", "聪明", "忠诚", "活泼", "耐心"],
        characteristics: {
            size: "大型犬",
            weight: "25-34公斤",
            height: "51-61厘米",
            lifespan: "10-12年",
            temperament: "温和友善，对人热情，学习能力强",
            grooming: "需要定期梳理毛发，换毛期需要每天梳理",
            exercise: "每天需要1-2小时运动，喜欢游泳和捡球",
            training: "智商极高，容易训练，适合新手主人",
            health: "常见髋关节发育不良和心脏病",
            origin: "苏格兰",
            price: "2000-8000元",
            popularity: "★★★★★"
        },
        gallery: [
            "images/golden-retriever.jpg",
            "images/golden-retriever-1.jpg",
            "images/golden-retriever-2.jpg"
        ]
    },
    {
        id: 2,
        name: "阿拉斯加",
        breed: "阿拉斯加雪橇犬",
        image: "images/alaskan-malamute.jpg",
        description: "阿拉斯加雪橇犬是最古老的雪橇犬之一，具有狼一般的外观，性格独立而友善。原产于阿拉斯加，用于拉雪橇和猎捕北极熊，是力量与耐力的象征。",
        traits: ["强壮", "独立", "忠诚", "耐寒", "温顺"],
        characteristics: {
            size: "大型犬",
            weight: "32-43公斤",
            height: "58-66厘米",
            lifespan: "12-15年",
            temperament: "独立友善，对主人忠诚，但不适合做护卫犬",
            grooming: "需要经常梳理厚毛，换毛期掉毛严重",
            exercise: "需要大量运动，喜欢拉雪橇和长途步行",
            training: "性格独立，训练需要耐心，早期社会化很重要",
            health: "常见髋关节发育不良和眼部疾病",
            origin: "美国阿拉斯加",
            price: "3000-10000元",
            popularity: "★★★★☆"
        },
        gallery: [
            "images/alaskan-malamute.jpg",
            "images/alaskan-malamute-1.jpg",
            "images/alaskan-malamute-2.jpg"
        ]
    },
    {
        id: 3,
        name: "柯基",
        breed: "威尔士柯基犬",
        image: "images/corgi.jpg",
        description: "柯基犬虽然腿短，但充满活力，是英国皇室最喜爱的犬种之一。分为彭布罗克和卡迪根两种，以可爱的短腿和活泼的性格闻名。",
        traits: ["活泼", "聪明", "勇敢", "友好", "机警"],
        characteristics: {
            size: "小型犬",
            weight: "10-14公斤",
            height: "25-30厘米",
            lifespan: "12-15年",
            temperament: "活泼聪明，易于训练，有时固执",
            grooming: "需要定期梳理，换毛期掉毛较多",
            exercise: "适量运动即可，喜欢追逐游戏",
            training: "聪明但有时固执，需要耐心训练",
            health: "常见椎间盘疾病和肥胖症",
            origin: "英国威尔士",
            price: "2500-8000元",
            popularity: "★★★★★"
        },
        gallery: [
            "images/corgi.jpg",
            "images/corgi-1.jpg",
            "images/corgi-2.jpg"
        ]
    },
    {
        id: 4,
        name: "柴犬",
        breed: "日本柴犬",
        image: "images/shiba-inu.jpg",
        description: "柴犬是一种源自日本的中小型犬种，以其狐狸般的外貌和独立的性格而闻名。是日本最古老的犬种之一，被誉为'活着的国宝'。",
        traits: ["独立", "忠诚", "机警", "干净", "勇敢"],
        characteristics: {
            size: "中型犬",
            weight: "8-11公斤",
            height: "35-41厘米",
            lifespan: "12-16年",
            temperament: "独立机警，对主人忠诚，对陌生人保持距离",
            grooming: "自我清洁能力强，像猫一样爱干净",
            exercise: "适量运动，喜欢散步和探索",
            training: "性格独立，训练难度较高，需要经验丰富的主人",
            health: "常见过敏和髋关节问题",
            origin: "日本",
            price: "3000-12000元",
            popularity: "★★★★☆"
        },
        gallery: [
            "images/shiba-inu.jpg",
            "images/shiba-inu-1.jpg",
            "images/shiba-inu-2.jpg"
        ]
    },
    {
        id: 5,
        name: "哈士奇",
        breed: "西伯利亚雪橇犬",
        image: "images/husky.jpg",
        description: "哈士奇以其美丽的蓝色眼睛和狼一般的外观而闻名，是充满活力的工作犬。原产于西伯利亚，用于拉雪橇，以耐力和友好性格著称。",
        traits: ["活泼", "友善", "独立", "精力充沛", "淘气"],
        characteristics: {
            size: "中型犬",
            weight: "16-27公斤",
            height: "51-60厘米",
            lifespan: "12-14年",
            temperament: "友善活泼，对人友好但不适合做护卫犬",
            grooming: "双层被毛，需要经常梳理，换毛期掉毛严重",
            exercise: "需要大量运动和刺激，每天至少2小时",
            training: "聪明但独立，训练需要创意和耐心",
            health: "常见眼部疾病和髋关节发育不良",
            origin: "俄罗斯西伯利亚",
            price: "2000-8000元",
            popularity: "★★★★☆"
        },
        gallery: [
            "images/husky.jpg",
            "images/husky-1.jpg",
            "images/husky-2.jpg"
        ]
    },
    {
        id: 6,
        name: "泰迪",
        breed: "贵宾犬",
        image: "images/poodle.jpg",
        description: "贵宾犬是最聪明的犬种之一，智商排名第二，不掉毛，非常适合过敏体质的人饲养。分为标准型、迷你型和玩具型三种。",
        traits: ["聪明", "活泼", "忠诚", "不掉毛", "优雅"],
        characteristics: {
            size: "小型犬（玩具型）",
            weight: "2-4公斤",
            height: "20-28厘米",
            lifespan: "12-15年",
            temperament: "聪明易训，对人友善，学习能力强",
            grooming: "需要定期专业美容，每月修剪一次",
            exercise: "适量运动即可，室内活动为主",
            training: "智商极高，学会新指令只需5次重复",
            health: "常见髋关节发育不良和眼部疾病",
            origin: "法国/德国",
            price: "1500-6000元",
            popularity: "★★★★★"
        },
        gallery: [
            "images/poodle.jpg",
            "images/poodle-1.jpg",
            "images/poodle-2.jpg"
        ]
    }
];

// 全局变量
let selectedPet = null;
let petStatus = {
    happiness: 70,
    hunger: 70,
    energy: 70
};

// 新增全局变量
let chatMessages = [];
let dailyCheckInData = {
    lastCheckIn: null,
    streak: 0,
    hasCheckedInToday: false
};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// 初始化应用
function initializeApp() {
    renderPets();
    renderGallery();
    setupEventListeners();
    updateStatusBar();
    addPageLoadAnimations();
    enhanceInteractions();
    
    // 初始化新增功能
    if (typeof renderEncyclopedia === 'function') {
        renderEncyclopedia();
    }
    if (typeof renderUserCenter === 'function') {
        renderUserCenter();
    }
    
    // 初始化新功能
    initializeChat();
    initializeDailyCheckIn();
    
    // 延迟添加鼠标跟随效果，确保页面完全加载
    setTimeout(() => {
        if (window.innerWidth > 768) {
            addMouseFollower();
        }
    }, 1000);
}

// 渲染宠物卡片
function renderPets() {
    const petsGrid = document.getElementById('petsGrid');
    petsGrid.innerHTML = '';

    petsData.forEach(pet => {
        const petCard = createPetCard(pet);
        petsGrid.appendChild(petCard);
    });
}

// 创建宠物卡片
function createPetCard(pet) {
    const card = document.createElement('div');
    card.className = 'pet-card';
    card.onclick = () => showPetDetails(pet);

    card.innerHTML = `
        <img src="${pet.image}" alt="${pet.name}" class="pet-image" loading="lazy" aspect-ratio="4/3">
        <div class="pet-info">
            <h3 class="pet-name">${pet.name}</h3>
            <p class="pet-breed">${pet.breed}</p>
            <p class="pet-description">${pet.description}</p>
            <div class="pet-traits">
                ${pet.traits.map(trait => `<span class="trait-tag">${trait}</span>`).join('')}
            </div>
        </div>
    `;

    return card;
}

// 显示宠物详情
function showPetDetails(pet) {
    const modal = document.getElementById('petModal');
    const modalDetails = document.getElementById('modalPetDetails');

    modalDetails.innerHTML = `
        <div class="modal-pet-header">
            <img src="${pet.image}" alt="${pet.name}" class="modal-pet-image" loading="lazy" aspect-ratio="1/1">
            <div class="modal-pet-info">
                <h3>${pet.name}</h3>
                <p class="breed">${pet.breed}</p>
                <div class="modal-traits">
                    ${pet.traits.map(trait => `<span class="trait-tag">${trait}</span>`).join('')}
                </div>
            </div>
        </div>
        <p class="modal-description">${pet.description}</p>
        <div class="modal-details">
            <h4>品种特征</h4>
            <div class="detail-grid">
                <div class="detail-item">
                    <span class="detail-label">体型：</span>
                    <span class="detail-value">${pet.characteristics.size}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">体重：</span>
                    <span class="detail-value">${pet.characteristics.weight}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">身高：</span>
                    <span class="detail-value">${pet.characteristics.height}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">寿命：</span>
                    <span class="detail-value">${pet.characteristics.lifespan}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">性格：</span>
                    <span class="detail-value">${pet.characteristics.temperament}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">护理：</span>
                    <span class="detail-value">${pet.characteristics.grooming}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">运动：</span>
                    <span class="detail-value">${pet.characteristics.exercise}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">训练：</span>
                    <span class="detail-value">${pet.characteristics.training}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">原产地：</span>
                    <span class="detail-value">${pet.characteristics.origin}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">价格：</span>
                    <span class="detail-value">${pet.characteristics.price}</span>
                </div>
            </div>
            <div class="detail-rating">
                <span class="detail-label">受欢迎程度：</span>
                <span class="rating-stars">${pet.characteristics.popularity}</span>
            </div>
        </div>
        <button class="select-pet-btn" onclick="selectPet(${pet.id})">
            <i class="fas fa-check-circle"></i> 选择这个宠物
        </button>
    `;

    modal.style.display = 'block';
}

// 关闭宠物详情模态框
function closePetModal() {
    const modal = document.getElementById('petModal');
    modal.style.display = 'none';
}

// 选择宠物
function selectPet(petId) {
    selectedPet = petsData.find(pet => pet.id === petId);
    closePetModal();
    updatePetDisplay();
    
    // 更新签到界面
    updateCheckInUI();
    
    // 清空聊天记录并添加欢迎消息
    const messagesContainer = document.getElementById('chatMessages');
    if (messagesContainer) {
        messagesContainer.innerHTML = '';
        addChatMessage('system', `欢迎 ${selectedPet.name}！现在可以开始对话了！`);
        addChatMessage('pet', `${selectedPet.name}开心地摇着尾巴！汪汪~`);
    }
    
    // 滚动到互动区域
    setTimeout(() => {
        scrollToSection('interaction');
    }, 300);

    // 显示选择成功的反馈
    showNotification(`成功选择了 ${selectedPet.name}！现在可以开始互动了。`);
}

// 更新宠物显示
function updatePetDisplay() {
    const petDisplay = document.getElementById('petDisplay');
    
    if (selectedPet) {
        petDisplay.innerHTML = `
            <div class="current-pet-display">
                <img src="${selectedPet.image}" alt="${selectedPet.name}" class="current-pet-image" loading="lazy" aspect-ratio="1/1">
                <h3 class="current-pet-name">${selectedPet.name}</h3>
                <p class="current-pet-mood">心情：${getPetMood()}</p>
            </div>
        `;
    } else {
        petDisplay.innerHTML = `
            <div class="no-pet-selected">
                <i class="fas fa-hand-pointer"></i>
                <p>请先选择一个宠物伙伴</p>
            </div>
        `;
    }
}

// 获取宠物心情
function getPetMood() {
    const avgStatus = (petStatus.happiness + petStatus.hunger + petStatus.energy) / 3;
    if (avgStatus >= 80) return '非常开心 😊';
    if (avgStatus >= 60) return '开心 🙂';
    if (avgStatus >= 40) return '一般 😐';
    if (avgStatus >= 20) return '不开心 😟';
    return '很难过 😢';
}

// 与宠物互动
function interactWithPet(action) {
    if (!selectedPet) {
        showNotification('请先选择一个宠物伙伴！', 'warning');
        return;
    }

    const petDisplay = document.getElementById('petDisplay').querySelector('.current-pet-display');
    petDisplay.classList.add('pet-animation');
    
    setTimeout(() => {
        petDisplay.classList.remove('pet-animation');
    }, 1000);

    // 记录用户互动
    if (typeof userSystem !== 'undefined' && userSystem.currentUser) {
        userSystem.recordInteraction(selectedPet.id, action);
    }

    switch (action) {
        case 'feed':
            feedPet();
            break;
        case 'play':
            playWithPet();
            break;
        case 'pet':
            petThePet();
            break;
        case 'sleep':
            restPet();
            break;
    }
    
    updateStatusBar();
}

// 喂食宠物
function feedPet() {
    petStatus.hunger = Math.min(100, petStatus.hunger + 20);
    petStatus.happiness = Math.min(100, petStatus.happiness + 10);
    showNotification(`${selectedPet.name} 吃得很开心！饱食度 +20`, 'success');
}

// 与宠物玩耍
function playWithPet() {
    if (petStatus.energy < 20) {
        showNotification(`${selectedPet.name} 太累了，需要休息！`, 'warning');
        return;
    }
    
    petStatus.happiness = Math.min(100, petStatus.happiness + 15);
    petStatus.energy = Math.max(0, petStatus.energy - 20);
    petStatus.hunger = Math.max(0, petStatus.hunger - 10);
    showNotification(`${selectedPet.name} 玩得很开心！快乐值 +15`, 'success');
}

// 抚摸宠物
function petThePet() {
    petStatus.happiness = Math.min(100, petStatus.happiness + 8);
    showNotification(`${selectedPet.name} 很享受你的抚摸！快乐值 +8`, 'success');
}

// 让宠物休息
function restPet() {
    petStatus.energy = Math.min(100, petStatus.energy + 25);
    petStatus.happiness = Math.min(100, petStatus.happiness + 5);
    showNotification(`${selectedPet.name} 休息好了，精力充沛！活力值 +25`, 'success');
}

// 更新状态栏
function updateStatusBar() {
    document.getElementById('happinessBar').style.width = `${petStatus.happiness}%`;
    document.getElementById('hungerBar').style.width = `${petStatus.hunger}%`;
    document.getElementById('energyBar').style.width = `${petStatus.energy}%`;
}

// 渲染图片库
function renderGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    galleryGrid.innerHTML = '';

    petsData.forEach(pet => {
        pet.gallery.forEach((image, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.onclick = () => openImageModal(image, pet.name);

            galleryItem.innerHTML = `
                <img src="${image}" alt="${pet.name}" class="gallery-image" loading="lazy" aspect-ratio="4/3">
                <div class="gallery-overlay">
                    <p>${pet.name} - 照片 ${index + 1}</p>
                </div>
            `;

            galleryGrid.appendChild(galleryItem);
        });
    });
}

// 打开图片模态框（简化版）
function openImageModal(imageSrc, petName) {
    // 简单的图片预览，可以后续扩展为模态框
    console.log(`查看图片: ${imageSrc} - ${petName}`);
    showNotification(`正在查看 ${petName} 的照片`, 'info');
}

// 设置事件监听器
function setupEventListeners() {
    // 移动端菜单切换
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.querySelector('.nav-menu');

    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // 平滑滚动
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            
            // 移动端关闭菜单
            navMenu.classList.remove('active');
            
            // 更新活动链接
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // 点击模态框外部关闭
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('petModal');
        if (event.target === modal) {
            closePetModal();
        }
    });

    // 滚动时更新导航栏活动状态
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    });

    // 定期降低宠物状态值（模拟时间流逝）
    setInterval(() => {
        if (selectedPet) {
            petStatus.hunger = Math.max(0, petStatus.hunger - 1);
            petStatus.energy = Math.max(0, petStatus.energy - 1);
            petStatus.happiness = Math.max(0, petStatus.happiness - 0.5);
            updateStatusBar();
            updatePetDisplay();
        }
    }, 10000); // 每10秒更新一次
}

// 滚动到指定区域
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// 显示通知
function showNotification(message, type = 'info') {
    // 创建通知容器
    const notification = document.createElement('div');
    notification.className = 'notification';
    
    // 创建图标
    const icons = {
        success: 'fa-check-circle',
        warning: 'fa-exclamation-triangle', 
        info: 'fa-info-circle'
    };
    
    // 设置通知样式
    const colors = {
        success: 'linear-gradient(45deg, #28a745, #20c997)',
        warning: 'linear-gradient(45deg, #ffc107, #ff9800)',
        info: 'linear-gradient(45deg, #17a2b8, #007bff)'
    };
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 12px;">
            <i class="fas ${icons[type] || icons.info}" style="font-size: 1.2rem;"></i>
            <span style="flex: 1;">${message}</span>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        animation: slideInRight 0.5s ease;
        max-width: 350px;
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        font-weight: 500;
    `;

    // 添加到页面
    document.body.appendChild(notification);

    // 3秒后自动移除
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 500);
    }, 3000);
}

// 添加页面加载动画
function addPageLoadAnimations() {
    // 为所有section添加观察器
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 观察所有section
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        observer.observe(section);
    });
}

// 添加鼠标跟随效果
function addMouseFollower() {
    const cursor = document.createElement('div');
    cursor.className = 'mouse-follower';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: var(--primary-gradient);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: all 0.1s ease;
        opacity: 0.5;
        transform: translate(-50%, -50%);
    `;
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // 悬停效果
    document.addEventListener('mouseover', (e) => {
        if (e.target.matches('button, .pet-card, .control-btn, .nav-link')) {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursor.style.opacity = '0.8';
        }
    });

    document.addEventListener('mouseout', (e) => {
        if (e.target.matches('button, .pet-card, .control-btn, .nav-link')) {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.opacity = '0.5';
        }
    });
}

// 增强互动效果
function enhanceInteractions() {
    // 为按钮添加点击波纹效果
    document.querySelectorAll('button, .control-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                pointer-events: none;
                animation: ripple 0.6s ease-out;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                if (ripple.parentNode) {
                    ripple.parentNode.removeChild(ripple);
                }
            }, 600);
        });
    });
}

// 添加动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========== 新增功能函数 ==========

// 初始化对话功能
function initializeChat() {
    // 加载历史记录
    loadChatHistory();
    
    // 添加回车键发送消息
    const inputElement = document.getElementById('messageInput');
    if (inputElement) {
        inputElement.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

// 发送消息
function sendMessage() {
    const input = document.getElementById('messageInput');
    const message = input.value.trim();
    
    if (!message) return;
    if (!selectedPet) {
        showNotification('请先选择一个宠物伙伴！', 'warning');
        return;
    }
    
    // 添加用户消息
    addChatMessage('user', message);
    input.value = '';
    
    // 模拟宠物回复
    setTimeout(() => {
        const response = generatePetResponse(message);
        addChatMessage('pet', response);
    }, 1000 + Math.random() * 1000);
}

// 添加聊天消息到界面
function addChatMessage(sender, content) {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;
    
    const messageElement = document.createElement('div');
    messageElement.className = `message ${sender}`;
    
    const avatar = sender === 'user' ? '👤' : '🐕';
    const messageHTML = `
        <div class="message-avatar">${avatar}</div>
        <div class="message-content">${content}</div>
    `;
    
    messageElement.innerHTML = messageHTML;
    messagesContainer.appendChild(messageElement);
    
    // 滚动到底部
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // 保存到历史记录
    chatMessages.push({ sender, content, timestamp: Date.now() });
    saveChatHistory();
}

// 生成宠物回复
function generatePetResponse(userMessage) {
    const responses = {
        greeting: [
            `${selectedPet.name}很开心地摇着尾巴！汪汪~`,
            `${selectedPet.name}蹭了蹭你的腿，表示很开心！`,
            `${selectedPet.name}开心地跳了起来！`
        ],
        food: [
            `${selectedPet.name}闻了闻，好像很想吃东西！`,
            `汪汪！${selectedPet.name}看起来很饿的样子。`,
            `${selectedPet.name}用期待的眼神看着你...`
        ],
        play: [
            `${selectedPet.name}兴奋地转圈！想玩接球游戏！`,
            `汪汪！${selectedPet.name}叼来了它最爱的球！`,
            `${selectedPet.name}摇着尾巴，准备好玩耍了！`
        ],
        love: [
            `${selectedPet.name}用头蹭了蹭你，表示很喜欢你！`,
            `${selectedPet.name}温柔地舔了舔你的手~`,
            `${selectedPet.name}依偎在你身边，感觉很安心。`
        ],
        sleep: [
            `${selectedPet.name}打了个哈欠，看起来有点困了...`,
            `${selectedPet.name}找了个舒服的位置准备睡觉。`,
            `${selectedPet.name}闭上了眼睛，发出轻微的鼾声...`
        ],
        default: [
            `${selectedPet.name}歪着头看着你，好像在想什么...`,
            `汪汪！${selectedPet.name}摇着尾巴回应你。`,
            `${selectedPet.name}开心地在你身边转了一圈。`
        ]
    };
    
    const lowerMessage = userMessage.toLowerCase();
    let responseCategory = 'default';
    
    if (lowerMessage.includes('你好') || lowerMessage.includes('嗨') || lowerMessage.includes('哈喽')) {
        responseCategory = 'greeting';
    } else if (lowerMessage.includes('吃') || lowerMessage.includes('饿') || lowerMessage.includes('食物')) {
        responseCategory = 'food';
    } else if (lowerMessage.includes('玩') || lowerMessage.includes('游戏') || lowerMessage.includes('球')) {
        responseCategory = 'play';
    } else if (lowerMessage.includes('爱') || lowerMessage.includes('喜欢') || lowerMessage.includes('摸')) {
        responseCategory = 'love';
    } else if (lowerMessage.includes('睡') || lowerMessage.includes('困') || lowerMessage.includes('休息')) {
        responseCategory = 'sleep';
    }
    
    const categoryResponses = responses[responseCategory];
    return categoryResponses[Math.floor(Math.random() * categoryResponses.length)];
}

// 保存聊天历史
function saveChatHistory() {
    try {
        localStorage.setItem('petChatHistory', JSON.stringify(chatMessages));
    } catch (e) {
        console.error('保存聊天历史失败:', e);
    }
}

// 加载聊天历史
function loadChatHistory() {
    try {
        const saved = localStorage.getItem('petChatHistory');
        if (saved) {
            chatMessages = JSON.parse(saved);
            // 只显示最近的20条消息
            const recentMessages = chatMessages.slice(-20);
            recentMessages.forEach(msg => addChatMessage(msg.sender, msg.content));
        }
    } catch (e) {
        console.error('加载聊天历史失败:', e);
    }
}

// 初始化每日签到
function initializeDailyCheckIn() {
    const today = new Date().toDateString();
    const savedData = localStorage.getItem('dailyCheckInData');
    
    if (savedData) {
        dailyCheckInData = JSON.parse(savedData);
    }
    
    // 检查今天是否已签到
    dailyCheckInData.hasCheckedInToday = dailyCheckInData.lastCheckIn === today;
    
    updateCheckInUI();
}

// 每日签到
function dailyCheckIn() {
    if (dailyCheckInData.hasCheckedInToday) {
        showNotification('今天已经签到过了，明天再来吧！', 'warning');
        return;
    }
    
    if (!selectedPet) {
        showNotification('请先选择一个宠物伙伴！', 'warning');
        return;
    }
    
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    
    // 更新签到数据
    dailyCheckInData.lastCheckIn = today;
    dailyCheckInData.hasCheckedInToday = true;
    
    // 检查连续签到
    if (dailyCheckInData.lastCheckIn === yesterday || dailyCheckInData.streak === 0) {
        dailyCheckInData.streak += 1;
    } else {
        // 断签了，重新开始
        dailyCheckInData.streak = 1;
    }
    
    // 保存数据
    localStorage.setItem('dailyCheckInData', JSON.stringify(dailyCheckInData));
    
    // 给予奖励
    const rewards = calculateRewards(dailyCheckInData.streak);
    applyRewards(rewards);
    
    // 更新界面
    updateCheckInUI();
    
    // 显示签到成功消息
    const message = `签到成功！连续签到${dailyCheckInData.streak}天，获得${rewards.exp}经验值和${rewards.coins}金币！`;
    showNotification(message, 'success');
    
    // 添加宠物回应
    addChatMessage('pet', `${selectedPet.name}开心地跳了起来！连续签到${dailyCheckInData.streak}天了呢！`);
}

// 计算签到奖励
function calculateRewards(streak) {
    let baseExp = 10;
    let baseCoins = 5;
    
    // 连续签到奖励
    if (streak >= 30) {
        baseExp = 50;
        baseCoins = 30;
    } else if (streak >= 14) {
        baseExp = 30;
        baseCoins = 20;
    } else if (streak >= 7) {
        baseExp = 20;
        baseCoins = 15;
    } else if (streak >= 3) {
        baseExp = 15;
        baseCoins = 10;
    }
    
    return {
        exp: baseExp,
        coins: baseCoins
    };
}

// 应用签到奖励
function applyRewards(rewards) {
    // 提升宠物状态
    petStatus.happiness = Math.min(100, petStatus.happiness + rewards.exp / 2);
    petStatus.hunger = Math.min(100, petStatus.hunger + rewards.coins);
    petStatus.energy = Math.min(100, petStatus.energy + rewards.exp / 3);
    
    updateStatusBar();
    updatePetDisplay();
}

// 更新签到界面
function updateCheckInUI() {
    const checkInBtn = document.getElementById('checkInBtn');
    const checkInInfo = document.getElementById('checkInInfo');
    const streakDays = document.getElementById('streakDays');
    
    if (!checkInBtn || !checkInInfo || !streakDays) return;
    
    // 更新连续天数
    streakDays.textContent = dailyCheckInData.streak;
    
    // 更新签到按钮和信息
    if (dailyCheckInData.hasCheckedInToday) {
        checkInBtn.textContent = '已签到';
        checkInBtn.disabled = true;
        checkInInfo.textContent = `今日已签到，连续签到${dailyCheckInData.streak}天！${selectedPet ? selectedPet.name + '很开心！' : ''}`;
    } else {
        checkInBtn.textContent = '立即签到';
        checkInBtn.disabled = false;
        if (dailyCheckInData.streak > 0) {
            checkInInfo.textContent = `当前连续签到${dailyCheckInData.streak}天，记得每日签到保持连续哦！`;
        } else {
            checkInInfo.textContent = '每日签到可以获得奖励，连续签到有额外奖励！';
        }
    }
}