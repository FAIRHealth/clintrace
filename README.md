# ClinTRACE: Benchmarking Clinical Reasoning as Evidence Accumulates

**Accepted at ICLR 2027** · [Paper (PDF)](paper/ClinTRACE.pdf) · [Project website](https://fairhealth.github.io/clintrace/) · [Interactive leaderboard](https://fairhealth.github.io/clintrace/leaderboard.html)

Zhiwen You<sup>1</sup> · Austin C. Rezigh, MD<sup>2</sup> · Zihui Yun<sup>3</sup> · Alec B. Rezigh, MD<sup>4</sup> · Saman Nematollahi, MD<sup>5</sup> · Yue Guo, MBBS, PhD<sup>1</sup>

**Contact** · Yue Guo, MBBS, PhD · [yueg@illinois.edu](mailto:yueg@illinois.edu)

1. School of Information Sciences, University of Illinois Urbana-Champaign
2. Medicine Institute, Allegheny Health Network, Drexel University College of Medicine
3. Independent Researcher
4. Department of Medicine, Baylor College of Medicine
5. Division of Infectious Diseases, Department of Medicine, University of Arizona College of Medicine

## Benchmark

ClinTRACE evaluates how language models revise their clinical reasoning as new evidence arrives. It compares model responses with physician reasoning recorded at each stage of a case. The leaderboard reports aggregate results for 11 models across five tasks and 19 metrics on the VMR test split (131 cases, Table 3) and protected RLR set (184 cases, Table 14).

This repository hosts the paper and website. The underlying datasets and model rollouts are excluded.

## Citation

```bibtex
@misc{you2026clintracebenchmarkingclinicalreasoning,
      title={ClinTRACE: Benchmarking Clinical Reasoning as Evidence Accumulates}, 
      author={Zhiwen You and Austin C. Rezigh and Zihui Yun and Alec B. Rezigh and Saman Nematollahi and Yue Guo},
      year={2026},
      eprint={2612.29148},
      archivePrefix={arXiv},
      primaryClass={cs.CL},
      url={https://arxiv.org/abs/2612.29148}, 
}
```
