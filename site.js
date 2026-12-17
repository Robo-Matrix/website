  (function () {
    var BIBTEX = {
      fluxvla: String.raw`@article{li2026fluxvla,
  title={FluxVLA Engine: A One-Stop VLA Engineering Platform for Embodied Intelligence},
  author={Li, Yinhao and Mao, Weixin and Lan, Zihan and Rong, Jikun and Hu, Qirui and Zhang, Yiming and Deng, Weipeng and Shen, Bowen and Zhu, Minzhao and Mao, Yiming and Yang, Yan and Cui, Chenguang and Chen, Hongyuan and Huang, Xu and Zhao, Zheyi and Shen, Pinxi and He, Bozhen and Fu, Zhen and Wang, Yifan and Zhang, Zexin and Gao, Ang and Chen, Haoyu and Shi, Chengqi and Wu, Wenda and Chen, Hua},
  journal={arXiv preprint arXiv:2609.17210},
  year={2026}
}`,
      multigraspllm: String.raw`@inproceedings{li2026multigraspllm,
  title={Multi-GraspLLM: Multimodal LLM for Multi-Hand Semantic Guided Grasp Generation},
  author={Li, Haosheng and Mao, Weixin and Deng, Weipeng and Meng, Chenyu and Fan, Haoqiang and Wang, Tiancai and Yoshie, Osamu and Tan, Ping and Wang, Hongan and Deng, Xiaoming},
  booktitle={Conference on Robot Learning (CoRL)},
  year={2026}
}`,
      chembot: String.raw`@inproceedings{huang2026longterm,
  title={Long-Term Memory for VLA-based Agents in Open-World Task Execution},
  author={Huang, Xu and Mao, Weixin and Li, Yinhao and Chen, Hua and Zhao, Jiabao},
  booktitle={IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)},
  year={2026}
}`,
      bfapp: String.raw`@article{li2026bfapp,
  title={BFA++: Hierarchical Best-Feature-Aware Token Prune for Multi-View Vision Language Action Model},
  author={Li, Haosheng and Mao, Weixin and Lan, Zihan and Xiong, Hongwei and Wang, Hongan and Si, Chenyang and Liu, Ziwei and Deng, Xiaoming and Chen, Hua},
  journal={IEEE Robotics and Automation Letters},
  volume={11},
  number={5},
  pages={6002--6009},
  year={2026}
}`,
      bfa: String.raw`@article{lan2025bfa,
  title={BFA: Best-Feature-Aware Fusion for Multi-View Fine-Grained Manipulation},
  author={Lan, Zihan and Mao, Weixin and Li, Haosheng and Wang, Le and Wang, Tiancai and Fan, Haoqiang and Yoshie, Osamu},
  journal={IEEE Robotics and Automation Letters},
  volume={10},
  number={9},
  pages={8930--8937},
  year={2025},
  doi={10.1109/LRA.2025.3589149}
}`,
      robomatrix: String.raw`@article{mao2024robomatrix,
  title={Robomatrix: A skill-centric hierarchical framework for scalable robot task planning and execution in open-world},
  author={Mao, Weixin and Zhong, Weiheng and Jiang, Zhou and Fang, Dong and Zhang, Zhongyue and Lan, Zihan and Li, Haosheng and Jia, Fan and Wang, Tiancai and Fan, Haoqiang and others},
  journal={arXiv preprint arXiv:2412.00171},
  year={2024}
}`,
      pillarnest: String.raw`@article{mao2024pillarnest,
  title={PillarNeSt: Embracing Backbone Scaling and Pretraining for Pillar-Based 3D Object Detection},
  author={Mao, Weixin and Wang, Tiancai and Zhang, Diankun and Yan, Junjie and Yoshie, Osamu},
  journal={IEEE Transactions on Intelligent Vehicles},
  year={2024}
}`,
      adriver: String.raw`@article{jia2023adriver,
  title={ADriver-I: A General World Model for Autonomous Driving},
  author={Jia, Fan and Mao, Weixin and Liu, Yingfei and Zhao, Yucheng and Wen, Yuqing and Zhang, Chi and Zhang, Xiangyu and Wang, Tiancai},
  journal={arXiv preprint arXiv:2311.13549},
  year={2023}
}`
    };
    var dialog = document.getElementById('bibtex-dialog');
    var title = document.getElementById('bibtex-title');
    var text = document.getElementById('bibtex-text');
    var copy = document.getElementById('bibtex-copy');
    var COPY_LABEL = copy.textContent;

    document.querySelectorAll('.bibtex-button').forEach(function (button) {
      button.addEventListener('click', function () {
        var name = button.closest('.project').querySelector('h3').textContent;
        title.textContent = name + ' · BibTeX';
        text.textContent = BIBTEX[button.dataset.bib] || '';
        copy.textContent = COPY_LABEL;
        if (dialog.showModal) { dialog.showModal(); } else { dialog.setAttribute('open', ''); }
        copy.focus();
      });
    });

    function closeDialog() {
      if (dialog.close) { dialog.close(); } else { dialog.removeAttribute('open'); }
    }
    document.getElementById('bibtex-close').addEventListener('click', closeDialog);
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) closeDialog();
    });

    function selectText() {
      var range = document.createRange();
      range.selectNodeContents(text);
      var selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
    copy.addEventListener('click', function () {
      function done() { copy.textContent = copy.dataset.copied; }
      function fallback() {
        selectText();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) {}
        copy.textContent = ok ? copy.dataset.copied : copy.dataset.copyFallback;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text.textContent).then(done, fallback);
      } else {
        fallback();
      }
    });
  })();

(function () {
  var root = document.documentElement;
  var button = document.getElementById('theme-toggle');
  button.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  button.addEventListener('click', function () {
    var dark = root.dataset.theme !== 'dark';
    if (dark) { root.dataset.theme = 'dark'; } else { delete root.dataset.theme; }
    button.setAttribute('aria-pressed', String(dark));
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
  });
})();

(function () {
  var link = document.querySelector('.language-switch');
  var destination = new URL(link.href);

  function syncLanguageLink() {
    destination.hash = window.location.hash;
    link.href = destination.href;
  }

  syncLanguageLink();
  window.addEventListener('hashchange', syncLanguageLink);
})();
