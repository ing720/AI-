// 犬类知识百科数据
const encyclopediaData = {
    basicKnowledge: [
        {
            category: "犬类基础知识",
            title: "狗狗的感官世界",
            content: "狗狗的感官世界与人类大不相同。它们的嗅觉比人类灵敏10,000-100,000倍，能分辨出百万种不同的气味。听觉范围也更广，能听到更高频率的声音。但视觉相对较弱，主要是色盲，对动态物体更敏感。",
            icon: "fa-nose"
        },
        {
            category: "犬类基础知识", 
            title: "狗狗的语言",
            content: "狗狗通过身体语言与人类交流。摇尾巴通常表示兴奋，但也可能是紧张；耳朵的位置反映情绪；舔嘴唇可能是压力的表现；打哈欠可能是为了缓解紧张。理解这些信号能更好地与狗狗沟通。",
            icon: "fa-comments"
        },
        {
            category: "犬类基础知识",
            title: "犬类社会结构",
            content: "狗狗是群居动物，在野外会形成严格的社会等级。家犬也会将家庭成员视为群体，建立清晰的等级关系。了解这一点有助于建立正确的主导关系，避免行为问题。",
            icon: "fa-users"
        }
    ],
    healthCare: [
        {
            category: "健康护理",
            title: "疫苗接种计划",
            content: "幼犬需要接种核心疫苗：犬瘟热、细小病毒、腺病毒、副流感。通常6-8周开始接种，每3-4周一次，直到16周龄。成年犬需要每年加强免疫，有些疫苗可3年接种一次。",
            icon: "fa-syringe"
        },
        {
            category: "健康护理",
            title: "日常健康检查",
            content: "每周检查狗狗的耳朵、眼睛、牙齿和皮肤。注意是否有异常分泌物、红肿或异味。定期检查体重，触摸全身是否有异常肿块。早期发现问题能大大提高治疗成功率。",
            icon: "fa-stethoscope"
        },
        {
            category: "健康护理",
            title: "寄生虫预防",
            content: "每月进行体外寄生虫预防（跳蚤、蜱虫），每3个月进行体内驱虫。根据生活环境选择合适的预防方案。户外活动多的狗狗需要更频繁的检查和预防。",
            icon: "fa-bug"
        }
    ],
    nutrition: [
        {
            category: "营养饮食",
            title: "年龄阶段营养需求",
            content: "幼犬需要高蛋白、高热量支持生长发育；成年犬需要均衡营养维持健康；老年犬需要易消化的蛋白质和适量热量。不同年龄段的营养需求差异很大，需要选择合适的狗粮。",
            icon: "fa-bone"
        },
        {
            category: "营养饮食",
            title: "有害食物清单",
            content: "巧克力、洋葱、大蒜、葡萄、木糖醇对狗狗有毒。煮熟的骨头可能刺伤消化道。高盐、高糖食物对健康有害。误食这些物品应立即就医。",
            icon: "fa-exclamation-triangle"
        },
        {
            category: "营养饮食",
            title: "饮水与喂食习惯",
            content: "狗狗每天需要每公斤体重60-100毫升的水。定时定量喂食比自由采食更健康。避免餐后剧烈运动，预防胃扭转。选择适合狗狗体型和年龄的食盆。",
            icon: "fa-tint"
        }
    ],
    training: [
        {
            category: "训练教育",
            title: "正向强化训练",
            content: "使用奖励（食物、玩具、表扬）来强化期望行为。避免惩罚，这可能导致恐惧和攻击性。训练要及时，在狗狗做出正确行为的3秒内给予奖励。保持一致性，所有家庭成员使用相同的指令。",
            icon: "fa-graduation-cap"
        },
        {
            category: "训练教育",
            title: "社会化关键期",
            content: "3-16周是社会化关键期，应该让幼犬接触各种人、动物、环境和声音。良好的社会化能预防成年后的行为问题。但要注意安全，避免与其他未免疫的狗狗接触。",
            icon: "fa-child"
        },
        {
            category: "训练教育",
            title: "常见行为问题解决",
            content: "分离焦虑：逐渐增加独处时间；过度吠叫：找出原因并解决；破坏行为：增加运动和精神刺激；攻击性：寻求专业帮助。大多数行为问题通过正确训练都能改善。",
            icon: "fa-brain"
        }
    ],
    breeds: [
        {
            category: "品种特性",
            title: "工作犬vs伴侣犬",
            content: "工作犬（牧羊犬、警犬等）需要大量精神刺激和工作任务，否则容易产生行为问题。伴侣犬更适合家庭生活，运动需求相对较少。选择狗狗时要考虑自己的生活环境和时间安排。",
            icon: "fa-hammer"
        },
        {
            category: "品种特性",
            title: "体型与寿命",
            content: "小型犬通常寿命更长（12-16年），但可能更容易患牙齿问题。大型犬寿命较短（8-12年），但性格通常更温和。巨型犬的寿命最短（6-9年），但忠诚度极高。",
            icon: "fa-ruler"
        },
        {
            category: "品种特性",
            title: "混合品种的优势",
            content: "混合品种通常具有遗传多样性，遗传病风险较低。性格更多样化，外表独特。领养混合品种不仅能获得健康的伙伴，还能为流浪动物提供家。",
            icon: "fa-puzzle-piece"
        }
    ]
};

// 知识分类数据
const knowledgeCategories = [
    {
        id: 'basic',
        name: '基础知识',
        icon: 'fa-book',
        color: '#667eea',
        description: '了解狗狗的基本特性和行为'
    },
    {
        id: 'health',
        name: '健康护理',
        icon: 'fa-heartbeat',
        color: '#f093fb',
        description: '日常健康检查和疾病预防'
    },
    {
        id: 'nutrition',
        name: '营养饮食',
        icon: 'fa-utensils',
        color: '#4facfe',
        description: '科学的饮食计划和营养搭配'
    },
    {
        id: 'training',
        name: '训练教育',
        icon: 'fa-graduation-cap',
        color: '#fa709a',
        description: '有效的训练方法和行为纠正'
    },
    {
        id: 'breeds',
        name: '品种特性',
        icon: 'fa-dog',
        color: '#fee140',
        description: '不同品种的特点和需求'
    }
];

// 知识详情模板
function createKnowledgeDetail(article) {
    return `
        <div class="knowledge-detail">
            <div class="knowledge-header">
                <div class="knowledge-icon">
                    <i class="fas ${article.icon}"></i>
                </div>
                <div class="knowledge-meta">
                    <h3>${article.title}</h3>
                    <span class="knowledge-category">${article.category}</span>
                </div>
            </div>
            <div class="knowledge-content">
                <p>${article.content}</p>
            </div>
            <div class="knowledge-actions">
                <button class="knowledge-btn like-btn" onclick="likeKnowledge(${article.id || 0})">
                    <i class="fas fa-thumbs-up"></i>
                    <span>有用</span>
                </button>
                <button class="knowledge-btn share-btn" onclick="shareKnowledge('${article.title}')">
                    <i class="fas fa-share"></i>
                    <span>分享</span>
                </button>
                <button class="knowledge-btn bookmark-btn" onclick="bookmarkKnowledge(${article.id || 0})">
                    <i class="fas fa-bookmark"></i>
                    <span>收藏</span>
                </button>
            </div>
        </div>
    `;
}

// 渲染知识百科
function renderEncyclopedia() {
    const container = document.getElementById('encyclopediaContent');
    if (!container) return;

    container.innerHTML = '';

    // 渲染分类导航
    const categoriesNav = document.createElement('div');
    categoriesNav.className = 'categories-nav';
    categoriesNav.innerHTML = knowledgeCategories.map(cat => `
        <div class="category-card" onclick="filterByCategory('${cat.id}')" data-category="${cat.id}">
            <div class="category-icon" style="background: ${cat.color}">
                <i class="fas ${cat.icon}"></i>
            </div>
            <h4>${cat.name}</h4>
            <p>${cat.description}</p>
        </div>
    `).join('');

    container.appendChild(categoriesNav);

    // 渲染知识文章网格
    const articlesGrid = document.createElement('div');
    articlesGrid.className = 'articles-grid';
    articlesGrid.id = 'articlesGrid';

    // 合并所有文章
    const allArticles = [
        ...encyclopediaData.basicKnowledge,
        ...encyclopediaData.healthCare,
        ...encyclopediaData.nutrition,
        ...encyclopediaData.training,
        ...encyclopediaData.breeds
    ];

    articlesGrid.innerHTML = allArticles.map((article, index) => `
        <div class="article-card" data-category="${getCategoryId(article.category)}">
            ${createKnowledgeDetail({...article, id: index})}
        </div>
    `).join('');

    container.appendChild(articlesGrid);
}

// 根据分类名称获取分类ID
function getCategoryId(categoryName) {
    const mapping = {
        '犬类基础知识': 'basic',
        '健康护理': 'health',
        '营养饮食': 'nutrition',
        '训练教育': 'training',
        '品种特性': 'breeds'
    };
    return mapping[categoryName] || 'basic';
}

// 按分类筛选
function filterByCategory(categoryId) {
    const cards = document.querySelectorAll('.article-card');
    const categoryCards = document.querySelectorAll('.category-card');

    // 更新分类卡片状态
    categoryCards.forEach(card => {
        card.classList.toggle('active', card.dataset.category === categoryId);
    });

    // 显示/隐藏文章
    cards.forEach(card => {
        if (categoryId === 'all' || card.dataset.category === categoryId) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.animation = 'fadeInUp 0.5s ease forwards';
            }, 100);
        } else {
            card.style.display = 'none';
        }
    });
}

// 知识互动功能
function likeKnowledge(articleId) {
    showNotification('感谢您的反馈！我们会继续提供优质内容', 'success');
    // 这里可以添加实际的点赞逻辑
}

function shareKnowledge(title) {
    if (navigator.share) {
        navigator.share({
            title: title,
            text: `来自AI宠物商店的养宠知识：${title}`,
            url: window.location.href
        });
    } else {
        // 复制链接到剪贴板
        navigator.clipboard.writeText(window.location.href);
        showNotification('链接已复制到剪贴板', 'info');
    }
}

function bookmarkKnowledge(articleId) {
    showNotification('已添加到收藏夹', 'success');
    // 这里可以添加实际的收藏逻辑
}