/**
 * SyneSound Music Generation Module
 * 音乐生成、播放和下载功能模块
 *
 * 使用方法：
 * 1. 在 HTML 中引入此文件: <script src="music-generator.js"></script>
 * 2. 调用 generateMusicFromColors(colors) 生成音乐
 * 3. 确保 HTML 中有音频播放器元素
 */

// API 配置
const AGENT_API_URL = 'https://ep_x3et798mf.agentuity.run/api/a4bd9644be7e4f5687957a61cf724c17';

/**
 * 从颜色数组生成音乐
 * @param {string[]} colors - 颜色数组，例如: ['#FFD700', '#FFA500']
 * @param {Object} options - 可选参数
 * @param {number} options.duration - 音乐时长（秒），默认 20，范围 5-30
 * @param {string} options.provider - 音乐生成提供商，默认 'replicate'
 * @param {Function} options.onProgress - 进度回调函数
 * @param {Function} options.onSuccess - 成功回调函数
 * @param {Function} options.onError - 错误回调函数
 * @returns {Promise<Object>} 返回生成结果
 */
async function generateMusicFromColors(colors, options = {}) {
    const {
        duration = 20,
        provider = 'replicate',
        onProgress = null,
        onSuccess = null,
        onError = null
    } = options;

    // 验证输入
    if (!colors || colors.length === 0) {
        const error = new Error('Please provide at least one color');
        if (onError) onError(error);
        throw error;
    }

    try {
        // 通知开始生成
        if (onProgress) onProgress('Generating music... This may take 60-90 seconds ⏳');

        // 调用 Agentuity Agent API
        const response = await fetch(AGENT_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                colors: colors,
                action: 'generate',
                duration: duration,
                provider: provider
            })
        });

        if (!response.ok) {
            throw new Error(`API request failed: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();

        // 检查生成结果
        if (data.generation && data.generation.status === 'success') {
            const result = {
                musicParameters: data.music_parameters,
                audioUrl: null,
                audioBlob: null
            };

            // 处理音频 URL（Replicate 返回格式）
            if (data.generation.audio_url) {
                result.audioUrl = data.generation.audio_url;
            }
            // 处理 Base64 音频（HuggingFace 返回格式）
            else if (data.generation.audio_base64) {
                result.audioBlob = base64ToBlob(data.generation.audio_base64, 'audio/wav');
                result.audioUrl = URL.createObjectURL(result.audioBlob);
            } else {
                throw new Error('No audio data in response');
            }

            // 成功回调
            if (onSuccess) onSuccess(result);
            return result;

        } else if (data.generation && data.generation.error) {
            throw new Error(data.generation.error);
        } else {
            throw new Error('Unknown error occurred during music generation');
        }

    } catch (err) {
        console.error('Music generation error:', err);
        if (onError) onError(err);
        throw err;
    }
}

/**
 * 预览音乐参数（不生成实际音频）
 * @param {string[]} colors - 颜色数组
 * @returns {Promise<Object>} 返回音乐参数
 */
async function previewMusicParameters(colors) {
    if (!colors || colors.length === 0) {
        throw new Error('Please provide at least one color');
    }

    const response = await fetch(AGENT_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            colors: colors,
            action: 'preview'
        })
    });

    if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
    }

    const data = await response.json();
    return data.music_parameters;
}

/**
 * 播放音频
 * @param {string} audioUrl - 音频 URL
 * @param {string} audioElementId - audio 元素的 ID，默认 'musicAudio'
 */
function playAudio(audioUrl, audioElementId = 'musicAudio') {
    const audioElement = document.getElementById(audioElementId);
    const audioSource = audioElement.querySelector('source') || document.getElementById('audioSource');

    if (!audioElement || !audioSource) {
        console.error('Audio elements not found. Make sure you have <audio id="musicAudio"><source id="audioSource"></audio> in your HTML');
        return;
    }

    audioSource.src = audioUrl;
    audioElement.load();

    // 尝试自动播放（可能被浏览器阻止）
    setTimeout(() => {
        audioElement.play().catch(e => {
            console.log('Autoplay prevented by browser. User needs to click play manually.');
        });
    }, 500);
}

/**
 * 设置下载链接
 * @param {string} audioUrl - 音频 URL
 * @param {string} downloadLinkId - 下载链接元素的 ID，默认 'downloadLink'
 * @param {string} filename - 下载文件名，默认 'synesound-music.wav'
 */
function setupDownloadLink(audioUrl, downloadLinkId = 'downloadLink', filename = 'synesound-music.wav') {
    const downloadLink = document.getElementById(downloadLinkId);

    if (!downloadLink) {
        console.error('Download link element not found');
        return;
    }

    downloadLink.href = audioUrl;
    downloadLink.download = filename;
}

/**
 * 显示音频播放器
 * @param {string} audioPlayerId - 音频播放器容器的 ID，默认 'audioPlayer'
 */
function showAudioPlayer(audioPlayerId = 'audioPlayer') {
    const audioPlayer = document.getElementById(audioPlayerId);
    if (audioPlayer) {
        audioPlayer.style.display = 'block';
    }
}

/**
 * 隐藏音频播放器
 * @param {string} audioPlayerId - 音频播放器容器的 ID，默认 'audioPlayer'
 */
function hideAudioPlayer(audioPlayerId = 'audioPlayer') {
    const audioPlayer = document.getElementById(audioPlayerId);
    if (audioPlayer) {
        audioPlayer.style.display = 'none';
    }
}

/**
 * 完整的音乐生成流程（包含 UI 更新）
 * @param {string[]} colors - 颜色数组
 * @param {Object} uiElements - UI 元素 ID 配置
 */
async function generateAndPlayMusic(colors, uiElements = {}) {
    const {
        loadingId = 'loading',
        loadingTextId = 'loadingText',
        errorId = 'error',
        audioPlayerId = 'audioPlayer',
        audioElementId = 'musicAudio',
        downloadLinkId = 'downloadLink',
        generateButtonId = 'generateBtn'
    } = uiElements;

    const loading = document.getElementById(loadingId);
    const loadingText = document.getElementById(loadingTextId);
    const error = document.getElementById(errorId);
    const btn = document.getElementById(generateButtonId);

    // 显示加载状态
    if (loading) loading.classList.add('show');
    if (loadingText) loadingText.textContent = 'Generating music... This may take 60-90 seconds ⏳';
    if (error) error.classList.remove('show');
    if (btn) btn.disabled = true;
    hideAudioPlayer(audioPlayerId);

    try {
        const result = await generateMusicFromColors(colors, {
            duration: 20,
            onProgress: (message) => {
                if (loadingText) loadingText.textContent = message;
            }
        });

        // 设置音频播放
        playAudio(result.audioUrl, audioElementId);
        setupDownloadLink(result.audioUrl, downloadLinkId);
        showAudioPlayer(audioPlayerId);

        return result;

    } catch (err) {
        console.error('Error:', err);
        if (error) {
            error.textContent = `Error: ${err.message}`;
            error.classList.add('show');
        }
        throw err;

    } finally {
        // 恢复 UI 状态
        if (loading) loading.classList.remove('show');
        if (loadingText) loadingText.textContent = 'Analyzing colors...';
        if (btn) btn.disabled = false;
    }
}

/**
 * 辅助函数：将 Base64 转换为 Blob
 * @param {string} base64 - Base64 编码的字符串
 * @param {string} mimeType - MIME 类型，默认 'audio/wav'
 * @returns {Blob} Blob 对象
 */
function base64ToBlob(base64, mimeType = 'audio/wav') {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);

    for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: mimeType });
}

// 导出所有函数（如果使用模块化）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        generateMusicFromColors,
        previewMusicParameters,
        playAudio,
        setupDownloadLink,
        showAudioPlayer,
        hideAudioPlayer,
        generateAndPlayMusic,
        base64ToBlob
    };
}
