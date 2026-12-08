<template>
    <div class="result-container" v-loading="loading">
        <div v-if="!recommendations.length" class="empty-result">
            <div class="empty-icon">
                <i class="el-icon-collection"></i>
            </div>
            <h3>暂无收藏信息</h3>
            <p>您还未收藏任何旅行方案，快去收藏喜欢的方案吧</p>
        </div>

        <div v-else class="recommendations-list">
            <h2 class="result-title">
                <i class="el-icon-s-promotion"></i> AI为您推荐的旅行目的地
            </h2>

            <div class="card-wrapper">
                <div
                        v-for="(rec, index) in recommendations"
                        :key="rec.recommendationId"
                        class="recommendation-card"
                        :style="{ '--header-bg': getDiffAdjacentColor(index) }"
                >
                    <div class="card-header">
                        <h3 class="destination-name">{{ rec.destination }}</h3>
                        <div class="meta-info">
                            <span><i class="el-icon-coin"></i> {{ rec.estimatedCost || '待估算' }}</span>
                            <span><i class="el-icon-date"></i> {{ rec.bestSeason || '全年适宜' }}</span>
                        </div>
                    </div>

                    <div class="card-content">
                        <div class="info-section">
                            <h4><i class="el-icon-chat-dot-round"></i> 推荐理由</h4>
                            <p>{{ rec.recommendationReason || '暂无推荐理由' }}</p>
                        </div>

                        <div class="info-grid">
                            <div class="info-item">
                                <h4><i class="el-icon-house"></i> 住宿建议</h4>
                                <p>{{ rec.recommendedAccommodation || '暂无住宿建议' }}</p>
                            </div>
                            <div class="info-item">
                                <h4><i class="el-icon-truck"></i> 交通建议</h4>
                                <p>{{ rec.recommendedTransportation || '暂无交通建议' }}</p>
                            </div>
                        </div>

                        <div v-if="rec.specialTips" class="info-section">
                            <h4><i class="el-icon-warning-outline"></i> 特别提示</h4>
                            <p>{{ rec.specialTips }}</p>
                        </div>
                    </div>

                    <div class="card-footer">
                        <span>推荐生成时间：{{ formatDate(rec.createdAt) }}</span>
                        <el-button
                                type="text"
                                class="delete-btn"
                                @click="handleDelete(rec)"
                        >
                            <i class="el-icon-delete"></i> 删除
                        </el-button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
    export default {
        name: "TravelRecommendation",
        data() {
            return {
                loading: true,
                recommendations: [],
                lightColorPool: [
                    '#e0f5ff', '#d6f4ff', '#e6fbff',
                    '#e8f8f5', '#d4f1f4', '#eafaf1',
                    '#fff9e6', '#fff6e0', '#fff3d6',
                    '#ffebee', '#fce4ec', '#fef0f0'
                ],
                user: null
            };
        },
        created() {
            this.initPage();
        },
        methods: {
            initPage() {
                this.user = JSON.parse(localStorage.getItem("user"));
                axios.get("http://localhost:8181/list?id="+this.user.id).then((response) => {
                    this.loading = false;
                    this.recommendations = response.data.data
                });
            },
            handleDelete(rec) {
                this.$confirm("确定删除这条收藏吗？", "提示", {
                    confirmButtonText: "确定",
                    cancelButtonText: "取消",
                    type: "warning",
                })
                    .then(() =>
                        axios.delete("http://localhost:8181/delete?id=" + rec.id)
                    )
                    .then((response) => {
                        if (response.data.data === true) {
                            this.recommendations = this.recommendations.filter(
                                (item) => item.id !== rec.id
                            );
                            this.$message.success("删除成功");
                        } else {
                            this.$message.error("删除失败，请稍后重试");
                        }
                    })
                    .catch(() => {});
            },
            formatDate(timestamp) {
                if (!timestamp) return "N/A";
                const date = new Date(timestamp);
                if (isNaN(date.getTime())) {
                    return "无效日期";
                }
                return date.toLocaleString("zh-CN", {
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                });
            },
            // 保证一行相邻两个卡片背景色绝对不同
            getDiffAdjacentColor(index) {
                const colorLen = this.lightColorPool.length;
                let currentColor = this.lightColorPool[index % colorLen];

                if (index % 2 === 1) {
                    const prevColor = this.lightColorPool[(index - 1) % colorLen];
                    if (currentColor === prevColor) {
                        currentColor = this.lightColorPool[(index + 1) % colorLen];
                    }
                }
                return currentColor;
            }
        },
    };
</script>

<style scoped>
    /* 空状态居中样式 */
    .empty-result {
        width: 100% !important;
        height: calc(100% - 48px) !important;
        display: flex !important;
        flex-direction: column !important;
        justify-content: center !important;
        align-items: center !important;
        text-align: center !important;
        padding: 60px 20px !important;
        color: #909399 !important;
        margin: 0 auto !important;
    }
    .empty-icon { font-size: 60px; color: #c0c4cc; margin-bottom: 20px; }
    .empty-result h3 { font-size: 20px; margin-bottom: 12px; color: #606266; }
    .empty-result p { font-size: 14px; line-height: 1.6; }

    /* 根容器样式 */
    .travel-recommendation-app {
        height: 100vh;
        min-height: 100vh;
        background-color: #f5f7fa;
        font-family: "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", sans-serif;
        padding-top: 24px;
        box-sizing: border-box;
        overflow: hidden;
    }
    .result-container {
        width: 100%;
        height: 100%;
        background-color: white;
        border-radius: 8px;
        box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
        padding: 24px;
        box-sizing: border-box;
        overflow-y: auto;
        text-align: left;
        margin-top: 70px;
    }
    .result-title {
        font-size: 20px;
        color: #409eff;
        margin-bottom: 24px;
        display: flex;
        align-items: center;
        gap: 8px;
    }

    /* ✅ 核心优化：一行两列+高度自适应+横竖间距完全统一固定 */
    .card-wrapper {
        display: flex;
        flex-wrap: wrap;
        width: 100%;
        align-items: flex-start; /* 顶部对齐，取消等高约束 */
        row-gap: 20px; /* ✅ 纵向间距固定20px，所有行上下间距完全一致 */
        column-gap: 20px; /* ✅ 横向间距固定20px，同行左右间距一致 */
    }
    .recommendation-card {
        width: calc(50% - 10px); /* 固定宽度实现一行两列，完美适配横向间距 */
        border: 1px solid #e6e9f0;
        border-radius: 8px;
        overflow: hidden;
        transition: all 0.3s ease-in-out;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
        transform-origin: center center;
        box-sizing: border-box;
        margin: 0 !important; /* 清空所有margin，间距完全由gap管控 */
    }
    .recommendation-card:hover {
        transform: scale(1.03);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12), 0 4px 12px rgba(0, 0, 0, 0.08);
        border-color: #d0e6ff;
    }

    .card-header {
        background-color: var(--header-bg) !important;
        padding: 16px 20px;
        border-bottom: 1px solid #e6e9f0;
        text-align: left;
    }
    .destination-name {
        margin: 0 0 8px;
        font-size: 22px;
        color: #303133;
        font-weight: 600;
    }
    .meta-info {
        display: flex;
        gap: 20px;
        font-size: 14px;
        color: #606266;
        flex-wrap: wrap;
    }
    .meta-info span { display: flex; align-items: center; gap: 6px; }

    .card-content { padding: 20px; text-align: left; }
    .info-section { margin-bottom: 20px; }
    .info-section h4 {
        font-size: 16px;
        color: #409eff;
        margin-bottom: 8px;
        display: flex;
        align-items: center;
        gap: 6px;
    }
    .info-section p { margin: 0; line-height: 1.6; color: #606266; }

    .info-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
        margin-bottom: 20px;
    }
    .info-item {
        background-color: #f9fafc;
        padding: 16px;
        border-radius: 6px;
        border: 1px solid #e6e9f0;
        text-align: left;
    }
    .info-item h4 {
        font-size: 15px;
        color: #409eff;
        margin-bottom: 8px;
        display: flex;
        align-items: center;
        gap: 6px;
    }
    .info-item p {
        margin: 0;
        line-height: 1.5;
        color: #606266;
        font-size: 14px;
    }

    .card-footer {
        padding: 12px 20px;
        background-color: #fafafa;
        border-top: 1px solid #e6e9f0;
        font-size: 13px;
        color: #909399;
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
    .delete-btn {
        padding: 0;
        color: #f56c6c;
        font-size: 13px;
    }
    .delete-btn:hover {
        color: #c9302c;
    }

    /* 移动端响应式适配：单列+纵向间距统一 */
    @media (max-width: 768px) {
        .travel-recommendation-app { padding-top: 16px; }
        .result-container { padding: 16px; }
        .info-grid { grid-template-columns: 1fr; }
        .empty-result { height: calc(100% - 32px) !important; padding: 20px !important; }
        .recommendation-card:hover { transform: scale(1); }
        .recommendation-card {
            width: 100% !important; /* 移动端占满宽度 */
        }
        .card-wrapper {
            row-gap: 15px; /* 移动端纵向间距适配调整 */
            column-gap: 0;
        }
    }
</style>
