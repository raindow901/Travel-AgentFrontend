<template>
    <div class="travel-recommendation-app">
        <div class="main-container">
            <div class="form-container">
                <el-form
                        ref="preferenceForm"
                        :model="userPreferences"
                        label-width="160px"
                        class="preference-form"
                        :rules="formRules"
                >
                    <div class="form-section">
                        <h2 class="section-title">
                            <i class="el-icon-user"></i> 基本旅行信息
                        </h2>
                        <el-form-item label="出发地" prop="departureCity">
                            <el-input v-model="userPreferences.departureCity" placeholder="请输入您的出发地，例如：浙江杭州" clearable></el-input>
                        </el-form-item>
                        <el-form-item label="目的地类型" prop="destinationType">
                            <el-select v-model="userPreferences.destinationType" placeholder="请选择您喜欢的目的地类型" style="width: 100%">
                                <el-option label="自然景观" value="自然景观"></el-option>
                                <el-option label="城市人文" value="城市人文"></el-option>
                                <el-option label="海滨度假" value="海滨度假"></el-option>
                                <el-option label="历史文化" value="历史文化"></el-option>
                                <el-option label="乡村田园" value="乡村田园"></el-option>
                                <el-option label="主题乐园" value="主题乐园"></el-option>
                                <el-option label="购物城市" value="购物城市"></el-option>
                                <el-option label="探险户外" value="探险户外"></el-option>
                            </el-select>
                        </el-form-item>
                        <el-form-item label="预算范围" prop="budgetRange">
                            <el-select v-model="userPreferences.budgetRange" placeholder="请选择您的预算范围" style="width: 100%">
                                <el-option label="经济型 (人均1000元以下)" value="经济型"></el-option>
                                <el-option label="舒适型 (人均1000-3000元)" value="舒适型"></el-option>
                                <el-option label="豪华型 (人均3000元以上)" value="豪华型"></el-option>
                            </el-select>
                        </el-form-item>
                        <el-form-item label="出行时间" prop="travelTime">
                            <el-input v-model="userPreferences.travelTime" placeholder="例如：夏季、国庆假期、3天2晚、下周末" clearable></el-input>
                        </el-form-item>
                        <el-form-item label="同行人类型" prop="companionType">
                            <el-select v-model="userPreferences.companionType" placeholder="请选择同行人类型" style="width: 100%">
                                <el-option label="独自旅行" value="独自旅行"></el-option>
                                <el-option label="情侣/夫妻" value="情侣"></el-option>
                                <el-option label="家庭亲子" value="家庭亲子"></el-option>
                                <el-option label="朋友结伴" value="朋友结伴"></el-option>
                                <el-option label="公司团建" value="公司团建"></el-option>
                            </el-select>
                        </el-form-item>
                    </div>
                    <div class="form-section">
                        <h2 class="section-title">
                            <i class="el-icon-setting"></i> 详细偏好设置
                        </h2>
                        <el-form-item label="活动偏好" prop="activityPref" style="text-align: left !important;">
                            <el-checkbox-group v-model="userPreferences.activityPrefArray" @change="updateActivityPref" style="text-align: left !important; width: 100%;">
                                <el-checkbox label="美食"></el-checkbox>
                                <el-checkbox label="徒步登山"></el-checkbox>
                                <el-checkbox label="文化体验"></el-checkbox>
                                <el-checkbox label="水上活动"></el-checkbox>
                                <el-checkbox label="购物血拼"></el-checkbox>
                                <el-checkbox label="休闲放松"></el-checkbox>
                                <el-checkbox label="夜生活"></el-checkbox>
                            </el-checkbox-group>
                        </el-form-item>
                        <el-form-item label="住宿偏好" prop="accommodationPref" style="text-align: left !important;">
                            <el-radio-group v-model="userPreferences.accommodationPref" style="text-align: left !important; width: 100%; display: block;margin-top: 12px">
                                <el-radio label="经济酒店">经济酒店</el-radio>
                                <el-radio label="星级酒店">星级酒店</el-radio>
                                <el-radio label="特色民宿">特色民宿</el-radio>
                                <el-radio style="margin-top: 16px" label="青年旅舍">青年旅舍</el-radio>
                                <el-radio label="度假村">度假村</el-radio>
                            </el-radio-group>
                        </el-form-item>
                        <el-form-item label="交通方式" prop="transportation" style="text-align: left !important;">
                            <el-radio-group v-model="userPreferences.transportation" style="width: 100%; text-align: left !important; display: block;margin-top: 12px">
                                <el-radio label="飞机">飞机</el-radio>
                                <el-radio label="高铁">高铁</el-radio>
                                <el-radio label="自驾">自驾</el-radio>
                                <el-radio label="火车">火车</el-radio>
                                <el-radio label="大巴">大巴</el-radio>
                            </el-radio-group>
                        </el-form-item>
                        <el-form-item label="特殊要求">
                            <el-input type="textarea" v-model="userPreferences.specialRequire" placeholder="请输入您的特殊要求，如：宠物友好、无障碍设施、适合老人、儿童设施等" :rows="3" maxlength="255" show-word-limit></el-input>
                        </el-form-item>
                    </div>
                    <div class="form-actions">
                        <el-button type="primary" @click="submitPreferences" :loading="submitLoading" size="large" icon="el-icon-s-promotion">获取AI推荐</el-button>
                        <el-button @click="resetForm" size="large" icon="el-icon-refresh" :disabled="!streamCompleted">重置表单</el-button>
                        <div class="form-tips" v-if="userMessagePreview">
                            <p><strong>将发送给AI的内容预览：</strong></p>
                            <div class="preview-content">{{ userMessagePreview }}</div>
                        </div>
                    </div>
                </el-form>
            </div>
            <div class="result-container" v-loading="loading">
                <div class="card-header chat-header">
                    <span class="card-title"><i class="el-icon-s-promotion"></i> AI旅行推荐方案</span>
                    <el-tag type="success" size="mini">实时生成</el-tag>
                </div>
                <div class="result-body" ref="resultScrollContainer">
                    <div class="empty-result" v-if="!messages.length">
                        <div class="empty-icon"><i class="el-icon-s-flag"></i></div>
                        <h3>等待AI专属推荐</h3>
                        <p>填写左侧旅行偏好，点击「获取AI推荐」，为您生成精准旅行方案</p>
                    </div>
                    <div v-else class="message-list">
                        <div
                                v-for="(item, index) in messages"
                                :key="index"
                                :class="['message-row', item.role]"
                        >
                            <div class="avatar">
                                <i :class="item.role === 'user' ? 'el-icon-user' : 'el-icon-s-promotion'"></i>
                            </div>
                            <div class="bubble">
                                <div v-if="item.role === 'user'" class="bubble-text">{{ item.content }}</div>
                                <div v-else class="stream-content" v-html="formatContent(item.content)"></div>
                            </div>
                        </div>
                        <div class="card-footer" v-if="hasAiMessage">
                            <!-- 收藏按钮新增倒计时展示 + 双重禁用规则 -->
                            <el-button
                                    type="text"
                                    size="mini"
                                    :icon="isCollected ? 'el-icon-star' : 'el-icon-star-off'"
                                    :class="{ collected: isCollected }"
                                    @click="handleCollect"
                                    :disabled="!streamCompleted || countDown > 0"
                            >
                                {{ countDown > 0 ? `收藏方案(${countDown}s)` : '收藏方案' }}
                            </el-button>
                            <span class="create-time">生成时间：{{ formatDate(new Date()) }}</span>
                        </div>
                    </div>
                </div>
                <div class="chat-input-bar">
                    <el-input
                            v-model="chatMessage"
                            placeholder="您好，我是您的旅行助手，有什么可以帮您？"
                            clearable
                            :disabled="loading"
                            @keyup.enter.native="sendMessage"
                    ></el-input>
                    <el-button type="primary" :loading="loading" @click="sendMessage">发送</el-button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
    import axios from "axios";
    export default {
        name: "TravelRecommendation",
        data() {
            return {
                chatMessage: "",
                messages: [],
                eventSource: null,
                loading: false,
                isCollected: false,
                submitLoading: false,
                streamCompleted: true,
                countDown: 0,
                countDownTimer: null,
                userPreferences: {
                    userId: null,
                    departureCity: "浙江杭州",
                    destinationType: "海滨度假",
                    budgetRange: "舒适型",
                    travelTime: "寒假",
                    companionType: "独自旅行",
                    activityPref: "",
                    activityPrefArray: [],
                    accommodationPref: "",
                    transportation: "",
                    specialRequire: "",
                    createdAt: null,
                },
                recommendations: [],
                formRules: {
                    departureCity: [{ required: true, message: "请输入出发地", trigger: "blur" }],
                    destinationType: [{ required: true, message: "请选择目的地类型", trigger: "change" }],
                    budgetRange: [{ required: true, message: "请选择预算范围", trigger: "change" }],
                    travelTime: [{ required: true, message: "请输入出行时间", trigger: "blur" }],
                    companionType: [{ required: true, message: "请选择同行人类型", trigger: "change" }],
                },
                user: ""
            };
        },
        computed: {
            //生成用户选项预览
            userMessagePreview() {
                const requiredFields = ["departureCity", "destinationType", "budgetRange", "travelTime", "companionType"];
                if (requiredFields.some((field) => !this.userPreferences[field])) return "";
                let message = `我想规划一次旅行，`;
                message += `我从${this.userPreferences.departureCity}出发，`;
                message += `我喜欢的目的地类型是${this.userPreferences.destinationType}，`;
                message += `我的预算范围是${this.userPreferences.budgetRange}，`;
                message += `计划${this.userPreferences.travelTime}出行，`;
                message += `同行人是${this.userPreferences.companionType}。`;
                if (this.userPreferences.activityPref) message += `我喜欢${this.userPreferences.activityPref}，`;
                if (this.userPreferences.accommodationPref) message += `住宿方面偏好${this.userPreferences.accommodationPref}，`;
                if (this.userPreferences.transportation) message += `交通方式希望主要使用${this.userPreferences.transportation}，`;
                if (this.userPreferences.specialRequire) message += `另外我还有一些特殊要求：${this.userPreferences.specialRequire}。`;
                message += `请根据以上信息，为我推荐合适的目的地，并给出推荐理由、预估费用、最佳出行季节、住宿建议、交通建议和特别提示。`;
                return message;
            },
            //是否存在AI回复
            hasAiMessage() {
                return this.messages.some((item) => item.role === "ai");
            }
        },
        methods: {
            //偏好设置更新
            updateActivityPref(selected) {
                this.userPreferences.activityPref = selected.join("、");
            },
           
            submitPreferences() {
                this.$refs.preferenceForm.validate();
                this.messages = [];
                this.messages.push({ role: "user", content: this.userMessagePreview });
                this.startStream(this.userMessagePreview);
            },
            //发送对话框消息
            sendMessage() {
                const msg = this.chatMessage.trim();
                if (!msg) {
                    this.$message.warning("请输入内容");
                    return;
                }
                if (this.loading) return;
                this.chatMessage = "";
                this.messages.push({ role: "user", content: msg });
                this.startStream(msg);
            },
            //启动SSE流式请求 
            //核心方法
            startStream(msg) {
                if (this.eventSource) {
                    this.eventSource.close();
                    this.eventSource = null;
                }
                this.resetCountDown();
                this.submitLoading = true;
                this.loading = true;
                this.streamCompleted = false;
                this.isCollected = false;
                const aiMessage = { role: "ai", content: "" };
                this.messages.push(aiMessage);
                const requestUrl = 'http://localhost:8181/suggest?msg=' + encodeURIComponent(msg);
                this.eventSource = new EventSource(requestUrl);
                this.eventSource.onmessage = (event) => {
                    this.loading = false
                    aiMessage.content += event.data;
                    this.scrollToBottom();
                };
                this.eventSource.onerror = (err) => {
                    this.stopStream();
                    this.streamCompleted = true;
                    // 流式完成后，立即启动20秒倒计时
                    this.startCountDown();
                };
            },
            //浏览器滚动条自适应
            scrollToBottom() {
                this.$nextTick(() => {
                    const container = this.$refs.resultScrollContainer;
                    if (container) container.scrollTop = container.scrollHeight;
                });
            },
            //关闭stream流
            stopStream() {
                if (this.eventSource) {
                    this.eventSource.close();
                    this.eventSource = null;
                }
                this.submitLoading = false;
                this.loading = false;
                this.streamCompleted = true;
            },
            //重置表单
            resetForm() {
                this.$refs.preferenceForm.resetFields();
                this.userPreferences.specialRequire = '';
                this.userPreferences.activityPrefArray = [];
                this.messages = [];
                this.chatMessage = "";
                this.recommendations = [];
                this.streamCompleted = true;
                //重置表单时，重置倒计时+销毁定时器
                this.resetCountDown();
            },
            //将AI输出转换为可显示的html
            formatContent(text) {
                if (!text) return "";
                let content = text;
                content = content.replace(/#/g, '');
                content = content.replace(/---/g, '');
                content = content.replace(/-/g, '');
                content = content.replace(/>/g, '');
                content = content.replace(/\|/g, '');
                content = content.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
                content = content.replace(/\n/g, '<br/>');
                return content;
            },
            //日期格式化
            formatDate(timestamp) {
                if (!timestamp) return "N/A";
                const date = new Date(timestamp);
                if (isNaN(date.getTime())) return "无效日期";
                return date.toLocaleString("zh-CN", {
                    year: "numeric", month: "2-digit", day: "2-digit",
                    hour: "2-digit", minute: "2-digit",
                });
            },
            //收藏方法
            handleCollect() {
                this.user = JSON.parse(localStorage.getItem("user"));
                if(this.isCollected) return;
                this.isCollected = !this.isCollected;
                axios.get("http://localhost:8181/collect?id="+this.user.id).then((response) => {
                    if(response.data) {
                        this.$message.success("收藏成功！");
                    } else {
                        this.$message.error("收藏失败！");
                    }
                });
            },
            //启动20秒倒计时方法（核心逻辑）
            startCountDown() {
                // 重置倒计时初始值为20秒
                //时间过短会出现后端AiRecommendations赋值的问题导致AiRecommendations为空，导致数据错误
                this.countDown = 10;
                // 先销毁旧定时器，防止重复计时
                if (this.countDownTimer) clearInterval(this.countDownTimer);
                // 启动定时器，每秒减1
                this.countDownTimer = setInterval(() => {
                    if (this.countDown > 0) {
                        this.countDown--;
                    } else {
                        // 倒计时结束，销毁定时器
                        clearInterval(this.countDownTimer);
                        this.countDownTimer = null;
                    }
                }, 1000);
            },
            //重置倒计时方法
            resetCountDown() {
                this.countDown = 0;
                if (this.countDownTimer) {
                    clearInterval(this.countDownTimer);
                    this.countDownTimer = null;
                }
            }
        },
        //组件销毁时销毁定时器，避免内存泄漏
        beforeDestroy() {
            this.resetCountDown();
        }
    };
</script>

<style scoped>
    .stream-content b {
        font-weight: 700;
        color: #303133;
    }
    .stream-content {
        font-size: 15px;
        color: #333333;
        line-height: 1.8;
        text-align: left !important;
        direction: ltr !important;
        word-wrap: break-word;
        width: 100%;
        padding: 8px 0;
    }
    .travel-recommendation-app {
        background-color: #f5f7fa;
        font-family: "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", sans-serif;
        padding-top: 84px;
        margin-top: -100px;
    }
    .main-container {
        display: flex;
        max-width: 1600px;
        margin: 0 auto;
        padding: 24px;
        gap: 24px;
    }
    .form-container {
        flex: 2;
        min-width: 500px;
        background-color: white;
        border-radius: 8px;
        box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
        padding: 24px;
        overflow-y: auto;
        max-height: 800px;
    }
    .result-container {
        flex: 3;
        display: flex;
        flex-direction: column;
        background-color: white;
        border-radius: 8px;
        box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
        padding: 24px;
        overflow: hidden;
        max-height: 800px;
    }
    .chat-header {
        flex-shrink: 0;
        padding-bottom: 12px;
        border-bottom: 1px solid #e6e9f0;
        margin-bottom: 12px;
    }
    .result-body {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
    }
    .message-list {
        display: flex;
        flex-direction: column;
        gap: 16px;
    }
    .message-row {
        display: flex;
        align-items: flex-start;
        gap: 10px;
    }
    .message-row.user {
        flex-direction: row-reverse;
    }
    .avatar {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        color: #ffffff;
        flex-shrink: 0;
    }
    .message-row.user .avatar {
        background-color: #409eff;
    }
    .message-row.ai .avatar {
        background-color: #67c23a;
    }
    .bubble {
        max-width: 78%;
        padding: 10px 14px;
        border-radius: 8px;
        background-color: #f4f6f9;
        color: #303133;
        font-size: 15px;
        line-height: 1.7;
        word-wrap: break-word;
    }
    .message-row.user .bubble {
        background-color: #409eff;
        color: #ffffff;
    }
    .bubble-text {
        white-space: pre-wrap;
        text-align: left;
    }
    .bubble .stream-content {
        width: auto;
        padding: 0;
    }
    .chat-input-bar {
        display: flex;
        gap: 12px;
        flex-shrink: 0;
        margin-top: 16px;
        padding-top: 16px;
        border-top: 1px solid #e6e9f0;
    }
    .chat-input-bar .el-input {
        flex: 1;
    }
    .form-section {
        margin-bottom: 32px;
        padding-bottom: 24px;
        border-bottom: 1px solid #e6e9f0;
    }
    .form-section:last-child { border-bottom: none; }
    .section-title {
        font-size: 18px;
        color: #409eff;
        margin-bottom: 20px;
        display: flex;
        align-items: center;
        gap: 8px;
    }
    .form-actions {
        margin-top: 32px;
        padding-top: 24px;
        text-align: center;
    }
    .form-tips {
        margin-top: 20px;
        padding: 16px;
        background-color: #f0f9ff;
        border-radius: 6px;
        border-left: 4px solid #409eff;
        text-align: left !important;
    }
    .preview-content {
        margin-top: 8px;
        padding: 12px;
        background-color: white;
        border-radius: 4px;
        border: 1px solid #dcdfe6;
        font-size: 14px;
        line-height: 1.5;
        color: #606266;
        max-height: 200px;
        overflow-y: auto;
        text-align: left !important;
        white-space: pre-wrap;
    }
    .empty-result {
        text-align: center;
        padding: 60px 20px;
        color: #909399;
    }
    .empty-icon {
        font-size: 60px;
        color: #c0c4cc;
        margin-bottom: 20px;
    }
    .empty-result h3 {
        font-size: 20px;
        margin-bottom: 12px;
        color: #606266;
    }
    .card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-weight: 600;
    }
    .card-title {
        font-size: 16px;
        color: #303133;
        display: flex;
        align-items: center;
        gap: 6px;
    }
    .card-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 20px;
        padding-top: 12px;
        border-top: 1px solid #f0f0f0;
        font-size: 12px;
        color: #909399;
    }
    .create-time {
        flex: 1;
        text-align: right;
    }
    :deep(.collected) {
        color: #F7BA1E !important;
    }
    /* ✅ 优化：禁用状态下按钮样式更友好，鼠标指针提示不可点击 */
    :deep(.el-button.is-disabled) {
        color: #C0C4CC !important;
        cursor: not-allowed;
    }

    @media (max-width: 1200px) {
        .main-container { flex-direction: column; }
        .form-container, .result-container { min-width: auto; max-height: none; }
    }
    @media (max-width: 768px) {
        .main-container { padding: 16px; }
        .form-container, .result-container { padding: 16px; }
    }
</style>
