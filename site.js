const $=s=>document.querySelector(s),mail='lishuhuaiofficial@gmail.com',git='https://github.com/lshAlgorithm'
const icon=d=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="'+d+'"/></svg>'
const file=icon('M5 2H14L19 7V22H5Z M14 2V8H19 M9 12H15 M9 16H15'),email=icon('M2 4H22V20H2Z M2 5L12 13 22 5'),world=icon('M2 12H22 M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2 M12 2Q3 12 12 22Q21 12 12 2'),hub=icon('M9 22V18Q9 16 10 16C4 16 2 12 4 7L4 3 8 5Q12 4 16 5L20 3 20 7C22 12 20 16 14 16Q15 16 15 18V22 M9 20C4 21 5 17 2 17')
let zh=location.search.includes('zh')
const t=(en,cn)=>zh?cn:en
const ids=['about','research','experience','honors']
function render(){
document.documentElement.lang=zh?'zh':'en'
const labels=t(['About','Research','Experience','Honors'],['关于我','学术研究','个人经历','获奖荣誉'])
$('#links').innerHTML=ids.map((id,i)=>'<a href="#'+id+'">'+labels[i]+'</a>').join('')
$('#lang').innerHTML=world+t('中文','English')
const papers=[
['ICLR 2027',t('First author','第一作者'),'TAO: Tool-Aware Joint Scheduling for LLM-Based Agentic Serving',
t('An agent may pause GPU inference while it waits for a tool. TAO predicts when each session can resume and chooses a GPU that can reuse its cached context.','智能体调用外部工具时，GPU 推理会暂停。TAO 预测各个会话何时能继续执行，并为它们选择可以复用上下文缓存的 GPU。'),
t('A dynamic program weighs tool readiness, cache reuse and token capacity together. Across 12 settings, latency fell by up to 26.8%, mean time to first token by up to 36.3%, and decode throughput rose by up to 29.5% against the best baseline for each metric.','通过动态规划联合考虑工具就绪时间、缓存收益和 token 容量。在 12 组设置中，相比各指标的最优基线，延迟最高降低 26.8%，平均首 token 时间最高降低 36.3%，解码吞吐最高提升 29.5%。'),'https://arxiv.org/abs/2610.37230'],
['NeurIPS 2026',t('First author','第一作者'),'MoE-SpAc: Efficient MoE Inference Based on Speculative Activation Utility in Heterogeneous Edge Scenarios',
t('On edge devices, moving experts into memory can take longer than running them. We use draft tokens to anticipate which experts to load next.','在边缘设备上，加载专家的耗时可能超过计算本身。我们利用投机解码生成的草稿 token，提前判断接下来要加载哪些专家。'),
t('The same demand estimate guides prefetching and eviction. Across seven benchmarks, token throughput improved by 42% over the strongest speculative decoding baseline.','用同一套需求估计指导预取和淘汰，并通过在线整数优化分配计算负载。在七项基准上，相比最强投机解码基线，吞吐提升 42%。'),'https://arxiv.org/abs/2603.09983',git+'/MoE-SpAc'],
[t('Submitted to IEEE TCAD','已投稿至 IEEE TCAD'),t('Co-first author','共同第一作者'),'Detecting Livelock and Quantifying Link-Up Latency in High-Speed Link Training',
t('Two endpoints can keep retrying forever even when each follows its own rules. We model timing offsets to distinguish permanent failure from a slow handshake.','即使两个端点都遵守协议，它们仍可能无限重试。我们对相对时间偏移建模，区分永远无法建链的活锁和耗时较长的握手。'),
'<em>IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems</em><br>'+t('A sparse Markov matrix identifies closed sets of states that cannot reach link-up. Across the tested configurations, the analysis achieved a 72.99× aggregate speedup over cycle-level Monte Carlo simulation.','稀疏马尔可夫矩阵可以识别无法建链的闭合状态集合。在测试配置中，分析方法相比逐周期蒙特卡洛仿真总体加速 72.99 倍。')],
['Cluster Computing · 2026',t('Co-author','共同作者'),'A dynamic edge caching method based on popularity prediction with an improved LSTNet network',
t('Which data should an edge server keep when storage is limited? LSTNetPro forecasts recurring demand and sudden peaks. An actor–critic policy uses these forecasts to decide what to cache and reduce the energy spent fetching data.','边缘服务器的存储空间有限，哪些数据值得留下？LSTNetPro 预测访问需求的周期变化和局部峰值，Actor-Critic 策略据此动态选择缓存内容，减少重复获取数据的能耗。'),
t('We combined temporal convolutions with self-attention and tested the model on three real-world datasets. On the video dataset, LSTNetPro reduced root relative squared error (RSE) by 24.38% and improved correlation (CORR) by 6.85% over LSTNet.','我们将时间卷积与自注意力结合，在三个真实数据集上评估预测效果。在视频数据集上，与原始 LSTNet 相比，LSTNetPro 的预测误差（RSE）降低了 24.38%，相关系数（CORR）提高了 6.85%。'),'https://doi.org/10.1007/s10586-025-05833-9']]
const records=[
[t('Sep 2026 – Present','2026.09 至今'),t('Shanghai Jiao Tong University','上海交通大学'),t('Ph.D. student in Computer Science and Technology, School of Artificial Intelligence. I work with Jianghao Lin, Dongdong Ge and Yinyu Ye.','人工智能学院计算机科学与技术专业博士在读，导师为林江浩、葛冬冬和叶荫宇。')],
[t('Sep 2026 – Present','2026.09 – 至今'),t('Cardinal · ruiEvidence','杉树科技 Cardinal · ruiEvidence'),t('I work on ruiEvidence, the Ruijin large language model project. I run pretraining and supervised fine-tuning on four nodes with eight NVIDIA H200 GPUs each and help clean the training data.','我在杉树科技参与瑞金大模型 ruiEvidence 项目，负责在 4 台各配备 8 张 NVIDIA H200 的服务器上开展预训练和监督微调（SFT），并协助清洗训练数据。')],
[t('Nov 2025 – May 2026','2025.11 – 2026.05'),t('Noumena · Product Research','物自体 Noumena · 产品研究部门'),t('As an agent development intern, I worked on simulating users with sparse interaction histories. Our paper was submitted to NAACL.','担任 Agent 开发实习生，负责 Agent Simulation 科研项目，研究如何模拟互动记录稀少的用户。以下论文已投稿至 NAACL。')+'<br><em>Voicing the Lurkers: Collaborative History Replay for Sparse User Simulation in Interactive Social Platforms</em>'],
[t('Sep 2022 – Jun 2026','2022.09 – 2026.06'),t('Shanghai University','上海大学'),t('B.Eng. in Artificial Intelligence, School of Computer Engineering and Science. I led our KDD Cup 2024 team in fine-tuning Llama 3 with LoRA to infer shopping intent.','计算机工程与科学学院人工智能专业学士。作为 KDD Cup 2024 队长，带队使用 LoRA 微调 Llama 3，推断电商用户的购物意图。')+' <a href="'+git+'/KDD"><b>'+t('Project code','项目代码')+'</b></a>']]
$('main').innerHTML=`<section id="about"><div><h1>${t('Shuhuai Li<span>李舒怀','李舒怀<span>Shuhuai Li')}</span></h1>
<p>${t('I’m a Ph.D. student in the School of Artificial Intelligence at <b>Shanghai Jiao Tong University</b>, advised by Jianghao Lin, Dongdong Ge and Yinyu Ye.','我在<b>上海交通大学</b>人工智能学院攻读计算机科学与技术博士学位，师从林江浩、葛冬冬和叶荫宇。')}</p>
<p>${t('I study how to run AI models efficiently. On clusters, I explore how to improve efficiency while keeping systems fault-tolerant. On edge devices, I focus on low-latency inference across heterogeneous hardware. I’m also building better ways to evaluate AI systems and working with AI to test the limits of the infrastructure they run on.','我的研究关注如何让 AI 模型更高效地运行。在集群侧，我探索如何兼顾运行效率与容错能力。在端侧，我研究如何在异构硬件上实现低时延推理。我也在完善 AI 系统的评测方法，与 AI 一起探索基础设施的性能边界。')}</p>
<div class="actions"><a class="primary" download href="${t('lishuhuai_cv.pdf','李舒怀_CV.pdf')}">${file+t('Download CV','下载简历')}</a><a href="mailto:${mail}">${email+t('Email','邮箱')}</a><a href="${git}">${hub}GitHub</a><a href="https://www.linkedin.com/in/shuhuai-li-10b247385/">LinkedIn</a></div></div><figure><img src="portrait.jpg?v=2" alt="Shuhuai Li 李舒怀"></figure></section>
<section id="research"><h2>${t('Selected Research','代表性研究')}</h2>${papers.map(([v,a,h,p,d,l,c],i)=>`<article>${'<button class="zoom" aria-label="'+t('Enlarge paper figure','放大论文原图')+'"><img alt="'+h+'" src="fig'+i+'.png"></button>'}<div><small>${v} &nbsp;·&nbsp; ${a}</small><h3>${h}</h3><p>${p}</p><div class="actions">${l?'<a href="'+l+'">'+file+t('Paper','论文')+'</a>':''}${c?'<a href="'+c+'">'+hub+t('Code','代码')+'</a>':''}</div><details><summary>${t('Method and results','方法与结果')}</summary><p>${d}</p></details></div></article>`).join('')}</section>
<section id="experience"><h2>${t('Education & Experience','教育与实习经历')}</h2>${records.map(([y,h,p])=>`<div class="record"><small>${y}</small><div><h3>${h}</h3><p>${p}</p></div></div>`).join('')}</section>
<section id="honors"><h2>${t('Honors & Awards','获奖荣誉')}</h2>${t(['Shanghai Outstanding Graduate','Shanghai Municipal Scholarship','ASC 2025 Student Supercomputer Challenge · National Second Prize, team leader','Huawei CodeCraft 2024 · Sixth place, Shanghe region','Shanghai Collegiate Programming Contest 2024 · Bronze medal','Group Programming Ladder Tournament 2024 · National Finals, Individual Third Prize'],['上海市优秀毕业生','上海市奖学金','ASC 2025 超算竞赛 · 全国二等奖，队长','2024 华为精英挑战赛 · 上合赛区第六名','2024 上海市大学生程序设计竞赛 · 铜奖','2024 团体程序设计天梯赛全国总决赛 · 个人三等奖']).map(x=>'<p>'+x+'</p>').join('')}</section>
<footer><a href="#about">Shuhuai Li · 李舒怀</a><a href="mailto:${mail}">${mail}</a></footer>`
highlight()
}
function highlight(){const k=window.innerHeight+scrollY>=document.body.scrollHeight-2?3:ids.filter(id=>$('#'+id).getBoundingClientRect().top<150).length-1;[...$('#links').children].forEach((a,i)=>a.classList.toggle('active',i===k));return k}
$('#lang').onclick=()=>{let id=ids[highlight()];zh=!zh;render();if(id)$('#'+id).scrollIntoView({behavior:'instant'})}
window.addEventListener('scroll',highlight)
render()

document.addEventListener('click',e=>{
 const btn=e.target.closest('.zoom'),dlg=$('dialog')
 if(btn){$('dialog img').src=btn.firstChild.src;$('dialog img').alt=btn.firstChild.alt;dlg.showModal()}
 else if(dlg.open)dlg.close()
})
