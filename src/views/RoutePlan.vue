<template>
    <div class="container">
        <el-card class="search-main-card">
            <div class="header">
                <h1>
                    <i class="el-icon-magic-stick header-icon"></i>
                    智能路线规划
                </h1>
                <p>输入您的出行需求，获取最优路线方案</p>
            </div>
            <el-form
                    :model="searchForm"
                    ref="searchForm"
                    :rules="rules"
                    label-width="100px"
                    class="search-form"
            >
                <el-row :gutter="24">
                    <el-col :span="8">
                        <el-form-item label="出发地" prop="departurePlace">
                            <el-input
                                    v-model="searchForm.departurePlace"
                                    placeholder="请输入出发地（如：上海）"
                                    clearable
                                    :class="{ 'input-focus': searchForm.departurePlace }"
                            />
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="目的地" prop="destination">
                            <el-input
                                    v-model="searchForm.destination"
                                    placeholder="请输入目的地（如：广州）"
                                    clearable
                                    :class="{ 'input-focus': searchForm.destination }"
                            />
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="优先级" prop="userPriority">
                            <el-select
                                    v-model="searchForm.userPriority"
                                    placeholder="请选择优先级"
                                    style="width: 100%"
                            >
                                <el-option label="价格优先" value="价格优先" />
                                <el-option label="时间优先" value="时间优先" />
                                <el-option label="舒适优先" value="舒适优先" />
                                <el-option label="平衡" value="平衡" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>

                <el-row>
                    <el-col :span="24">
                        <el-form-item label="备注信息" prop="remark">
                            <el-input
                                    type="textarea"
                                    v-model="searchForm.remark"
                                    :rows="3"
                                    placeholder="请输入预算范围、时间窗口等约束条件（可选）"
                            />
                        </el-form-item>
                    </el-col>
                </el-row>

                <el-row>
                    <el-col :span="24" class="button-group">
                        <el-button
                                type="primary"
                                @click="submitQuery"
                                :loading="loading"
                                size="large"
                                class="search-button"
                        >
                            <i class="el-icon-search"></i> 查询路线方案
                        </el-button>
                        <el-button
                                @click="resetForm"
                                size="large"
                                class="reset-button"
                                :disabled="loading"
                        >
                            <i class="el-icon-refresh"></i> 重置
                        </el-button>
                    </el-col>
                </el-row>
            </el-form>
        </el-card>

        <el-card class="result-card" v-if="queryResult">
            <div slot="header" class="result-header">
                <h2>
                    {{ queryResult.departurePlace }} → {{ queryResult.destination }}
                </h2>
                <span class="result-date">
                    {{ new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' }) }}
                </span>
            </div>

            <div v-if="schemes && schemes.length > 0">
                <h3 class="section-title">推荐方案</h3>
                <div class="scheme-list-container">
                    <div
                            class="scheme-item"
                            v-for="(scheme, index) in schemes"
                            :key="index"
                            :class="{ 'first-scheme': index === 0 }"
                    >
                        <div class="scheme-header">
                            <span class="scheme-index">{{ index + 1 }}</span>
                            <span class="route-type">{{ scheme.route || '综合路线' }}</span>
                            <span class="scheme-tag" v-if="index === 0">最佳推荐</span>
                        </div>

                        <div class="scheme-content">
                            <div
                                    v-for="(value, key) in scheme"
                                    :key="key"
                                    class="field-wrapper"
                            >
                                <div v-if="!['route', 'segments'].includes(key)" class="field-item">
                                    <div v-if="isSpecialField(key)" class="special-field">
                                        <span v-if="key === 'totalCost'" class="route-cost">
                                            💰 {{ formatKey(key) }}：{{ value }}
                                        </span>
                                        <span v-else-if="key === 'totalTime'" class="route-time">
                                            ⏱️ {{ formatKey(key) }}：{{ value }}
                                        </span>
                                        <span
                                                v-else-if="key === 'comfortLevel'"
                                                class="comfort-level"
                                                :class="getComfortClass(value)"
                                        >
                                            {{ formatKey(key) }}：{{ value }}
                                        </span>
                                        <span
                                                v-else-if="key === 'transferTimes' || key === 'transferCount'"
                                                class="transfer-count"
                                        >
                                            {{ formatKey(key) }}：{{ value }}
                                        </span>
                                        <span v-else>
                                            <strong>{{ formatKey(key) }}：</strong> {{ value }}
                                        </span>
                                    </div>
                                    <div v-else class="regular-field">
                                        <strong>{{ formatKey(key) }}：</strong> {{ value }}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="suggestion-box" v-if="queryResult.suggestion">
                <h3 class="suggestion-title">💡 出行建议</h3>
                <p>{{ queryResult.suggestion }}</p>
            </div>
        </el-card>

        <el-card class="empty-card" v-if="!queryResult && !loading && hasSearched">
            <div class="empty-state">
                <i class="el-icon-info" style="font-size: 48px;"></i>
                <p>暂无查询结果，请检查输入信息后重试</p>
            </div>
        </el-card>
    </div>
</template>

<script>
    export default {
        name: "RoutePlan",
        data() {
            return {
                loading: false,
                hasSearched: false,
                searchForm: {
                    departurePlace: "上海",
                    destination: "广州",
                    userPriority: "平衡",
                    remark: "",
                },
                rules: {
                    departurePlace: [{ required: true, message: "请输入出发地", trigger: "blur" }],
                    destination: [{ required: true, message: "请输入目的地", trigger: "blur" }],
                    userPriority: [{ required: true, message: "请选择优先级", trigger: "change" }],
                },
                queryResult: "",
                schemes: ""
            };
        },
        methods: {
            submitQuery() {
                this.$refs.searchForm.validate((valid) => {
                    if (valid) {
                        this.loading = true;
                        this.hasSearched = true;

                        let userMessage = `我想从${this.searchForm.departurePlace}到${this.searchForm.destination}`;
                        if (this.searchForm.userPriority) {
                            userMessage += `，优先级是${this.searchForm.userPriority}`;
                        }
                        if (this.searchForm.remark) {
                            userMessage += `，备注：${this.searchForm.remark}`;
                        }

                        axios.get("http://localhost:8181/route?msg="+userMessage)
                            .then((response) => {
                                this.loading = false;
                                this.queryResult = response.data.data;
                                if (this.queryResult && this.queryResult.schemes) {
                                    try {
                                        const parsedSchemes = JSON.parse(this.queryResult.schemes);
                                        this.schemes = Array.isArray(parsedSchemes)
                                            ? parsedSchemes
                                            : [parsedSchemes];
                                    } catch (e) {
                                        console.error("解析方案数据失败:", e);
                                        this.schemes = [];
                                        this.$message.error("方案数据格式异常，请重试");
                                    }
                                }
                                this.$message.success("查询成功！");
                            })

                    } else {
                        this.$message.warning("请完善必填信息");
                        return false;
                    }
                });
            },

            resetForm() {
                this.$refs.searchForm.resetFields();
                this.queryResult = null;
                this.schemes = [];
                this.hasSearched = false;
            },

            formatKey(key) {
                const keyMap = {
                    planId: "方案规划ID",
                    departurePlace: "出发地",
                    destination: "目的地",
                    userPriority: "用户优先级",
                    remark: "备注信息",
                    schemes: "推荐方案列表",
                    suggestion: "出行建议",
                    createTime: "生成时间",
                    schemeId: "方案ID",
                    trafficCombination: "交通组合",
                    totalTime: "总时长",
                    transferWaitTime: "中转等待时间",
                    totalCost: "总费用",
                    additionalCost: "附加费用",
                    comfortLevel: "舒适指数",
                    transferTimes: "中转次数",
                    departureTime: "出发时间",
                    arrivalTime: "到达时间",
                    route: "路线类型",
                    description: "方案描述",
                    transferCount: "换乘次数",
                    distance: "总距离",
                    carbonEmission: "碳排放",
                    segments: "行程分段",
                    price: "价格",
                    duration: "时长",
                    transport: "交通方式",
                    tollFee: "过路费",
                    departure: "出发地",
                    arrival: "到达地",
                    station: "车站",
                    frequency: "班次频率",
                    seatClass: "座位等级",
                    discount: "折扣信息",
                    reliability: "可靠性",
                    weatherImpact: "天气影响",
                };
                return (
                    keyMap[key] ||
                    key
                        .replace(/([A-Z])/g, " $1")
                        .replace(/^./, (match) => match.toUpperCase())
                        .replace(/_/g, " ")
                        .trim()
                );
            },

            isSpecialField(key) {
                return ["totalCost", "totalTime", "comfortLevel", "transferTimes", "transferCount", "additionalCost"].includes(key);
            },

            getComfortClass(level) {
                if (!level) return "";
                const levelStr = level.toLowerCase();
                if (level.includes("高") || level.includes("商务座") || level.includes("头等舱") || level.includes("直飞") || levelStr.includes("high") || levelStr.includes("business")) {
                    return "comfort-high";
                } else if (level.includes("中") || level.includes("二等座") || level.includes("经济舱") || levelStr.includes("medium") || levelStr.includes("economy")) {
                    return "comfort-medium";
                } else if (level.includes("低") || level.includes("硬座") || level.includes("无座") || levelStr.includes("low") || levelStr.includes("hard")) {
                    return "comfort-low";
                }
                return "";
            },
        },
    };
</script>

<style scoped>
    body {
        margin: 0;
        padding: 0;
        background-color: #f7f8fa;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    }

    .container {
        width: 100% !important;
        min-width: 100%;
        margin: 0 auto;
        box-sizing: border-box;
        margin-top: 70px;
        padding: 0 20px;
    }

    .search-main-card {
        background: #ffffff;
        border-radius: 16px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        padding: 32px;
        margin-bottom: 24px;
        border: 1px solid #f5f7fa;
        width: 100%;
        box-sizing: border-box;
    }

    .header {
        text-align: center;
        margin-bottom: 28px;
        padding-bottom: 20px;
        border-bottom: 1px solid #f0f2f5;
        color: #1d2129;
        width: 100%;
    }

    .header h1 {
        font-size: 28px;
        font-weight: 700;
        margin-bottom: 8px;
        color: #007bff;
        display: inline-flex;
        align-items: center;
        gap: 12px;
    }

    .header-icon {
        font-size: 32px;
        color: #007bff;
        transition: all 0.3s ease;
    }

    .header:hover .header-icon {
        transform: rotate(15deg);
        color: #0056b3;
    }

    .header p {
        font-size: 16px;
        color: #667085;
        margin: 0;
        line-height: 1.5;
    }

    .search-form {
        width: 100%;
    }

    .result-card, .empty-card {
        background: #ffffff;
        border-radius: 16px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        padding: 24px;
        margin-bottom: 24px;
        border: 1px solid #f5f7fa;
        width: 100%;
        box-sizing: border-box;
    }

    .result-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
        width: 100%;
    }

    .result-header h2 {
        font-size: 20px;
        font-weight: 600;
        color: #1d2129;
        margin: 0;
    }

    .result-date {
        font-size: 14px;
        color: #86909c;
    }

    .button-group {
        display: flex;
        justify-content: center;
        gap: 16px;
        margin-top: 12px;
        width: 100%;
    }

    .search-button {
        background: #007bff;
        border-color: #007bff;
        padding: 12px 32px;
        font-size: 16px;
        font-weight: 500;
        border-radius: 8px;
        transition: all 0.3s ease;
    }

    .search-button:hover {
        background: #0056b3;
        border-color: #0056b3;
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 123, 255, 0.2);
    }

    .reset-button {
        background: #f2f3f5;
        border-color: #f2f3f5;
        color: #4e5969;
        padding: 12px 32px;
        font-size: 16px;
        font-weight: 500;
        border-radius: 8px;
        transition: all 0.3s ease;
    }

    .reset-button:hover {
        background: #e5e6eb;
        border-color: #e5e6eb;
        color: #1d2129;
    }
    .reset-button:disabled {
        background: #f8f9fa;
        color: #c9cdd4;
        border-color: #e9ecef;
        cursor: not-allowed;
    }

    .section-title {
        font-size: 18px;
        font-weight: 600;
        color: #1d2129;
        margin-bottom: 20px;
        padding-bottom: 8px;
        border-bottom: 2px solid #007bff;
        display: block;
        width: 100%;
    }

    /* ✅ 一行3个并排布局 保留 */
    .scheme-list-container {
        display: flex;
        flex-wrap: wrap;
        gap: 15px;
        width: 100%;
    }
    .scheme-item {
        flex: 1;
        min-width: calc(33.333% - 12px);
        max-width: calc(33.333% - 12px);
        border-radius: 12px;
        padding: 18px;
        margin-bottom: 0 !important;
        background: #f7f8fa;
        border: 1px solid #f0f0f0;
        transition: all 0.3s ease;
        box-sizing: border-box;
        text-align: left !important; /* ✅ 核心：卡片全局强制居左 */
    }
    .scheme-item:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
    }
    .first-scheme {
        border: 2px solid #007bff;
        background: linear-gradient(135deg, rgba(0, 123, 255, 0.05) 0%, rgba(0, 123, 255, 0) 100%);
    }

    /* ✅ ========== 核心修改：所有板块内容 强制居左 ========== */
    .scheme-header {
        display: flex;
        justify-content: flex-start; /* ✅ 头部内容居左，取消两端对齐 */
        align-items: center;
        margin-bottom: 14px;
        padding-bottom: 10px;
        border-bottom: 1px solid #f0f0f0;
        width: 100%;
        gap: 8px; /* 元素间距优化 */
    }
    .scheme-index {
        width: 28px;
        height: 28px;
        background: #007bff;
        color: #ffffff;
        border-radius: 50%;
        font-size: 14px;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0; /* 防止被挤压 */
    }
    .route-type {
        font-weight: 600;
        font-size: 15px;
        color: #1d2129;
        text-align: left !important; /* ✅ 路线名称居左 */
        flex: none; /* 取消自动填充 */
        margin: 0 8px;
    }
    .scheme-tag {
        background: #007bff;
        color: #ffffff;
        padding: 3px 10px;
        border-radius: 20px;
        font-size: 15px;
        font-weight: 500;
        margin-left: auto; /* 最佳推荐标签右靠，不影响主体居左 */
    }

    .scheme-content {
        margin-top: 8px;
        width: 100%;
        text-align: left !important; /* ✅ 内容区全局居左 */
    }
    .field-wrapper {
        margin-bottom: 8px;
        width: 100%;
        text-align: left !important;
    }
    .field-item {
        display: flex;
        align-items: center;
        padding: 4px 0;
        flex-wrap: wrap;
        font-size: 13px;
        text-align: left !important;
    }
    .special-field {
        display: flex;
        align-items: center;
        width: 100%;
        margin-right: 0 !important;
        margin-bottom: 4px;
        text-align: left !important;
    }
    .regular-field {
        font-size: 13px;
        color: #4e5969;
        width: 100%;
        text-align: left !important;
    }

    .route-cost {
        color: #e53e3e;
        font-weight: 500;
    }
    .route-time {
        color: #38a169;
        font-weight: 500;
    }
    .comfort-level {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 2px 8px;
        border-radius: 12px;
        font-size: 11px;
        font-weight: 500;
        color: #ffffff;
        margin-right: 0;
    }
    .comfort-high { background-color: #38a169; }
    .comfort-medium { background-color: #ed8936; }
    .comfort-low { background-color: #e5e6eb; color: #666; }
    .transfer-count { color: #718096; }

    .suggestion-box {
        background: linear-gradient(135deg, #e8f4f8 0%, #f0f8fb 100%);
        border-left: 4px solid #007bff;
        padding: 16px;
        margin-top: 24px;
        border-radius: 8px;
        width: 100%;
        box-sizing: border-box;
        text-align: left;
    }
    .suggestion-title {
        font-size: 16px;
        font-weight: 600;
        color: #1d2129;
        margin-bottom: 8px;
    }
    .suggestion-box p {
        color: #4e5969;
        line-height: 1.6;
        margin: 0;
        font-size: 14px;
    }

    .empty-state {
        text-align: center;
        padding: 60px 20px;
        color: #86909c;
        width: 100%;
    }
    .empty-state i { color: #c9cdd4; margin-bottom: 16px; }
    .empty-state p { font-size: 16px; margin: 0; }

    .input-focus { border-color: #007bff; box-shadow: 0 0 0 2px rgba(0,123,255,0.2); }
    .el-form-item__label { font-weight: 500; color: #4e5969; }
    .el-input__inner, .el-textarea__inner {
        border-radius: 8px; border-color: #dcdfe6; transition: all 0.3s ease; width:100%;
    }
    .el-input__inner:focus { border-color: #007bff; box-shadow: 0 0 0 2px rgba(0,123,255,0.2); }

    /* 移动端单列适配 */
    @media (max-width: 768px) {
        .container { padding: 10px !important; margin-top: 50px; }
        .search-main-card { padding: 20px 15px; }
        .header h1 { font-size:24px; }
        .header-icon { font-size:28px; }
        .el-col { width:100% !important; margin-bottom:16px; }
        .button-group { flex-direction: column; gap:8px; padding:0; }

        .scheme-item {
            min-width: 100% !important;
            max-width: 100% !important;
            margin-bottom: 10px !important;
        }
        .scheme-header { flex-direction: row; align-items:center; gap:8px; }
        .el-form-item { label-width:80px !important; }
    }
</style>
