//鼠标控制视频的播放速度
//1.鼠标控制滑块的高度
//2.获取到滑块这个容器
const speedBar = document.querySelector('.speed-bar');
//3.鼠标移动时,改变滑块的高度
//4.监听鼠标在白色容器中的移动事件
const speed = document.querySelector('.speed');
//监听，鼠标移动事件
const video = document.querySelector('video');
speed.addEventListener('mousemove',function(e){
    //修改bar的高度
    //获取鼠标在Y轴坐标的变化
    const y = e.pageY - speed.offsetTop;//鼠标在白色容器中的Y轴坐标变化
    const persent=y / speed.offsetHeight;//鼠标在白色容器中的Y轴坐标变化占总高度的比例
    const height = Math.round(persent*100) + '%';
    speedBar.style.height = height;//修改滑块的高度
    //文本修改
    const min = 0.4;//最小播放速度
    const max = 4;//最大播放速度
    const playbackRate = min + (max - min) * persent;//鼠标在白色容器中的Y轴坐标变化占总高度的比例*最大播放速度-最小播放速度+最小播放速度=当前播放速度
    speedBar.textContent = playbackRate.toFixed(2)+'x';//播放速度保留两位小数
    //修改视频的播放速度
    video.playbackRate = playbackRate;
})