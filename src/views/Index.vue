<template>
    <div
            id="app"
            class="travel-platform"
            style="margin-top: 70px"
    >
        <!-- 保留的组件 -->
        <HeroSection
                :user-stats="userStats"
                @search="performSearch"
        />

        <RecommendedSection
                :recommended-items="recommendedItems"
                @view="viewRecommended"
        />

        <DataShowcase />

        <StatsShowcase />
    </div>
</template>

<script>
    import HeroSection from "@/components/userIndex/HeroSection.vue";
    import RecommendedSection from "@/components/userIndex/RecommendedSection.vue";
    import DataShowcase from "@/components/userIndex/DataShowcase.vue";
    import StatsShowcase from "@/components/userIndex/StatsShowcase.vue";

    export default {
        name: "TravelPlatformHome",
        components: {
            HeroSection,
            RecommendedSection,
            DataShowcase,
            StatsShowcase
        },
        data() {
            return {
                userStats: {
                    completedTrips: 5,
                    wishlistCount: 12,
                    rewards: 1250,
                },

                // 保留的为您推荐数据
                recommendedItems: [
                    {
                        id: 1,
                        title: "巴厘岛文化体验之旅",
                        description: "深入体验巴厘岛传统文化，包括传统舞蹈、手工艺和寺庙参观",
                        image:
                            "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
                        price: 8999,
                        duration: 7,
                        rating: 4.8,
                        groupSize: "小",
                        reason: "根据您的浏览历史推荐",
                    },
                    {
                        id: 2,
                        title: "日本美食探索之旅",
                        description: "从寿司制作到拉面品尝，全方位体验日本美食文化",
                        image:
                            "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
                        price: 6899,
                        duration: 5,
                        rating: 4.7,
                        groupSize: "小",
                        reason: "符合您的饮食偏好",
                    },
                    {
                        id: 3,
                        title: "新西兰自然探险",
                        description: "徒步、皮划艇和观星，全面体验新西兰的自然之美",
                        image:
                            "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
                        price: 15999,
                        duration: 10,
                        rating: 4.9,
                        groupSize: "中",
                        reason: "适合您的冒险偏好",
                    },
                ],
            };
        },
        methods: {
            // 保留的搜索处理
            performSearch(searchData) {
                if (searchData.query.trim()) {
                    alert(`搜索: ${searchData.query} | 类型: ${searchData.type}`);
                }
            },

            // 保留的推荐项目相关方法
            viewRecommended(item) {
                alert(`查看推荐项目: ${item.title}`);
            },
        },
    };
</script>

<style scoped>
    /* 全局基础样式 - 核心是统一居中容器和紧凑布局 */
    .travel-platform {
        font-family: "Helvetica Neue", Arial, sans-serif;
        color: #333;
        line-height: 1.6;
        max-width: 1400px; /* 限制最大宽度，保证紧凑感 */
        margin: 0 auto; /* 整体居中 */
        padding: 0;
    }

    /* 通用容器样式 - 所有子组件共享这个居中容器 */
    .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 20px;
        width: 100%;
    }

    /* 通用按钮样式（全局共享） */
    .btn {
        padding: 10px 20px;
        border-radius: 6px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s;
        border: none;
        font-size: 0.95rem;
    }

    .btn-primary {
        background-color: #2196f3;
        color: white;
    }

    .btn-primary:hover {
        background-color: #0b7dda;
    }

    .btn-outline {
        background-color: white;
        color: #2196f3;
        border: 1px solid #2196f3;
    }

    .btn-outline:hover {
        background-color: #f5f9ff;
    }

    .btn-small {
        padding: 8px 16px;
        font-size: 0.85rem;
    }

    /* 响应式基础调整 */
    @media (max-width: 768px) {
        .travel-platform {
            max-width: 100%;
            padding: 0;
        }

        .container {
            padding: 0 15px;
        }
    }
</style>
