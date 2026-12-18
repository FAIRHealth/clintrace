window.CLINTRACE_LEADERBOARD = {
 "setting": "Cumulative-context prompting",
 "aggregation": "Pooled over all timesteps",
 "tasks": [
  {
   "id": "progressive_hypothesis_reasoning",
   "short": "Task 1",
   "name": "Progressive Diagnostic Reasoning",
   "kind": "longitudinal",
   "tab": "Diagnosis & reasoning",
   "metrics": [
    {
     "key": "final_dx_icd10_exact",
     "name": "Top-1 DDx Acc (ICD-10)",
     "short": "ICD-10",
     "desc": "Final diagnosis maps to the same ICD-10 code as the reference.",
     "llj": false
    },
    {
     "key": "diagnosis_top1_accuracy",
     "name": "Top-1 DDx Acc",
     "short": "Top-1",
     "desc": "Reference diagnosis is the model's first-ranked diagnosis (LLM judge).",
     "llj": true
    },
    {
     "key": "diagnosis_top3_accuracy",
     "name": "Top-3 DDx Acc",
     "short": "Top-3",
     "desc": "Reference diagnosis is within the top 3 of the differential (LLM judge).",
     "llj": true
    },
    {
     "key": "diagnosis_top5_accuracy",
     "name": "Top-5 DDx Acc",
     "short": "Top-5",
     "desc": "Reference diagnosis is within the top 5 of the differential (LLM judge).",
     "llj": true
    },
    {
     "key": "clinical_concept_recall",
     "name": "Clinical concept recall",
     "short": "CCR",
     "desc": "Share of UMLS concepts in expert reasoning that the model's reasoning contains.",
     "llj": false
    },
    {
     "key": "reasoning_trace_recall",
     "name": "Reasoning trace recall",
     "short": "RTR",
     "desc": "Share of expert reasoning statements semantically matched (LLM judge).",
     "llj": true
    },
    {
     "key": "reasoning_trace_precision",
     "name": "Reasoning trace precision",
     "short": "RTP",
     "desc": "Share of model reasoning statements that match the expert reference.",
     "llj": true
    },
    {
     "key": "reasoning_quality_recall",
     "name": "Reasoning comprehensiveness",
     "short": "RC",
     "desc": "Share of expert rationales explicitly and fully covered, without contradiction (LLM judge).",
     "llj": true
    }
   ]
  },
  {
   "id": "action_planning",
   "short": "Task 2",
   "name": "Action Planning",
   "kind": "longitudinal",
   "tab": "Action planning",
   "metrics": [
    {
     "key": "action_concept_recall",
     "name": "Clinical concept recall",
     "short": "CCR",
     "desc": "Share of UMLS concepts in expert-requested actions that the model's actions contain.",
     "llj": false
    },
    {
     "key": "action_judge_recall",
     "name": "Action recall",
     "short": "Action recall",
     "desc": "Share of expert-requested actions covered by the model (LLM judge).",
     "llj": true
    },
    {
     "key": "action_precision",
     "name": "Action precision",
     "short": "Action precision",
     "desc": "Share of proposed actions that match expert requests made before outcomes were known.",
     "llj": true
    }
   ]
  },
  {
   "id": "hypothesis_tracking",
   "short": "Task 3",
   "name": "Hypothesis Tracking",
   "kind": "longitudinal",
   "tab": "Hypothesis tracking",
   "metrics": [
    {
     "key": "active_hypothesis_add_llm_judge_recall",
     "name": "Added hypothesis recall",
     "short": "Added recall",
     "desc": "Share of hypotheses newly added by experts that the model also adds (LLM judge).",
     "llj": true
    },
    {
     "key": "added_precision",
     "name": "Added hypothesis precision",
     "short": "Added precision",
     "desc": "Share of model additions that experts also added.",
     "llj": true
    },
    {
     "key": "active_hypothesis_drop_rate",
     "name": "Ruled-out hypothesis recall",
     "short": "Ruled-out recall",
     "desc": "Share of hypotheses removed by experts that the model also removes (string match).",
     "llj": false
    },
    {
     "key": "removed_precision",
     "name": "Ruled-out hypothesis precision",
     "short": "Ruled-out precision",
     "desc": "Share of model removals that experts also removed (string match).",
     "llj": false
    }
   ]
  },
  {
   "id": "case_reasoning_typing",
   "short": "Task 4",
   "name": "Clinical Evidence & Reasoning Typing",
   "kind": "pointwise",
   "tab": "Typing",
   "metrics": [
    {
     "key": "evidence_type_macro_f1",
     "name": "Evidence type macro-F1",
     "short": "Evidence F1",
     "desc": "Macro-F1 for evidence type (single-label).",
     "llj": false
    },
    {
     "key": "step_type_macro_f1",
     "name": "Step type macro-F1",
     "short": "Step F1",
     "desc": "Macro-F1 for reasoning step type (single-label).",
     "llj": false
    },
    {
     "key": "tag_macro_f1",
     "name": "Reasoning attributes macro-F1",
     "short": "Attributes F1",
     "desc": "Macro-F1 for reasoning attributes (multi-label).",
     "llj": false
    }
   ]
  },
  {
   "id": "evidence_hypothesis_relation",
   "short": "Task 5",
   "name": "Evidence–Hypothesis Relation Prediction",
   "kind": "pointwise",
   "tab": "Relation",
   "metrics": [
    {
     "key": "relation_macro_f1",
     "name": "Relation macro-F1",
     "short": "Relation F1",
     "desc": "Macro-F1 for support vs. refute.",
     "llj": false
    }
   ]
  }
 ],
 "models": [
  {
   "id": "GPT",
   "name": "GPT-5.6 Sol",
   "org": "OpenAI",
   "type": "proprietary",
   "size": null,
   "logo": "OpenAI.png"
  },
  {
   "id": "Claude",
   "name": "Claude Opus 5",
   "org": "Anthropic",
   "type": "proprietary",
   "size": null,
   "logo": "claude.png"
  },
  {
   "id": "Grok",
   "name": "Grok 4.3",
   "org": "xAI",
   "type": "proprietary",
   "size": null,
   "logo": "grok.png"
  },
  {
   "id": "Kimi",
   "name": "Kimi K2.6",
   "org": "Moonshot AI",
   "type": "open",
   "size": null,
   "logo": "kimi.png"
  },
  {
   "id": "DeepSeek",
   "name": "DeepSeek V4 Pro",
   "org": "DeepSeek",
   "type": "open",
   "size": null,
   "logo": "DeepSeek.png"
  },
  {
   "id": "Llama",
   "name": "Llama 3.1 8B Instruct",
   "org": "Meta",
   "type": "open",
   "size": "8B",
   "logo": "Meta.png"
  },
  {
   "id": "Qwen9B",
   "name": "Qwen 3.5 9B",
   "org": "Qwen",
   "type": "open",
   "size": "9B",
   "logo": "Qwen.png"
  },
  {
   "id": "Qwen27B",
   "name": "Qwen 3.8 27B",
   "org": "Qwen",
   "type": "open",
   "size": "27B",
   "logo": "Qwen.png"
  },
  {
   "id": "Lingshu",
   "name": "Lingshu 7B",
   "org": "Lingshu",
   "type": "medical",
   "size": "7B",
   "logo": "lingshu.png"
  },
  {
   "id": "Huatuo",
   "name": "HuatuoGPT 3 8B",
   "org": "FreedomIntelligence",
   "type": "medical",
   "size": "8B",
   "logo": null
  },
  {
   "id": "MedGemma",
   "name": "MedGemma 1.5 4B",
   "org": "Google",
   "type": "medical",
   "size": "4B",
   "logo": "Google.png"
  }
 ],
 "datasets": {
  "VMR": {
   "cases": 131,
   "table": 3,
   "page": 7,
   "results": {
    "GPT": {
     "final_dx_icd10_exact": [
      29.9,
      1.4
     ],
     "diagnosis_top1_accuracy": [
      50.7,
      1.9
     ],
     "diagnosis_top3_accuracy": [
      64.3,
      1.8
     ],
     "diagnosis_top5_accuracy": [
      70.7,
      1.1
     ],
     "clinical_concept_recall": [
      24.7,
      0.1
     ],
     "reasoning_trace_recall": [
      58.2,
      0.9
     ],
     "reasoning_trace_precision": [
      60.2,
      3.0
     ],
     "reasoning_quality_recall": [
      18.5,
      0.2
     ],
     "action_concept_recall": [
      20.4,
      0.5
     ],
     "action_judge_recall": [
      53.3,
      0.5
     ],
     "action_precision": [
      26.2,
      0.6
     ],
     "active_hypothesis_add_llm_judge_recall": [
      26.2,
      2.5
     ],
     "added_precision": [
      32.2,
      3.4
     ],
     "active_hypothesis_drop_rate": [
      60.4,
      1.3
     ],
     "removed_precision": [
      25.0,
      1.9
     ],
     "evidence_type_macro_f1": [
      67.2,
      1.5
     ],
     "step_type_macro_f1": [
      48.1,
      5.2
     ],
     "tag_macro_f1": [
      40.6,
      2.0
     ],
     "relation_macro_f1": [
      87.3,
      0.5
     ]
    },
    "Claude": {
     "final_dx_icd10_exact": [
      28.1,
      3.9
     ],
     "diagnosis_top1_accuracy": [
      54.1,
      4.5
     ],
     "diagnosis_top3_accuracy": [
      69.8,
      5.4
     ],
     "diagnosis_top5_accuracy": [
      76.7,
      4.9
     ],
     "clinical_concept_recall": [
      35.1,
      0.7
     ],
     "reasoning_trace_recall": [
      76.9,
      0.1
     ],
     "reasoning_trace_precision": [
      58.5,
      2.2
     ],
     "reasoning_quality_recall": [
      33.3,
      0.5
     ],
     "action_concept_recall": [
      26.7,
      1.1
     ],
     "action_judge_recall": [
      67.9,
      2.1
     ],
     "action_precision": [
      30.7,
      2.5
     ],
     "active_hypothesis_add_llm_judge_recall": [
      37.1,
      0.7
     ],
     "added_precision": [
      42.4,
      1.8
     ],
     "active_hypothesis_drop_rate": [
      56.8,
      4.2
     ],
     "removed_precision": [
      17.7,
      3.5
     ],
     "evidence_type_macro_f1": [
      67.6,
      1.8
     ],
     "step_type_macro_f1": [
      42.6,
      4.4
     ],
     "tag_macro_f1": [
      39.0,
      1.7
     ],
     "relation_macro_f1": [
      77.7,
      6.9
     ]
    },
    "Grok": {
     "final_dx_icd10_exact": [
      26.6,
      1.2
     ],
     "diagnosis_top1_accuracy": [
      45.5,
      2.6
     ],
     "diagnosis_top3_accuracy": [
      57.7,
      2.1
     ],
     "diagnosis_top5_accuracy": [
      63.5,
      2.0
     ],
     "clinical_concept_recall": [
      21.3,
      0.3
     ],
     "reasoning_trace_recall": [
      50.8,
      0.5
     ],
     "reasoning_trace_precision": [
      58.0,
      0.9
     ],
     "reasoning_quality_recall": [
      14.3,
      0.3
     ],
     "action_concept_recall": [
      7.6,
      0.2
     ],
     "action_judge_recall": [
      29.0,
      0.9
     ],
     "action_precision": [
      24.8,
      0.8
     ],
     "active_hypothesis_add_llm_judge_recall": [
      17.7,
      1.3
     ],
     "added_precision": [
      45.2,
      2.0
     ],
     "active_hypothesis_drop_rate": [
      64.0,
      3.7
     ],
     "removed_precision": [
      14.1,
      2.5
     ],
     "evidence_type_macro_f1": [
      62.7,
      2.8
     ],
     "step_type_macro_f1": [
      42.6,
      2.5
     ],
     "tag_macro_f1": [
      39.7,
      3.0
     ],
     "relation_macro_f1": [
      57.7,
      0.7
     ]
    },
    "Kimi": {
     "final_dx_icd10_exact": [
      26.0,
      0.9
     ],
     "diagnosis_top1_accuracy": [
      45.8,
      2.7
     ],
     "diagnosis_top3_accuracy": [
      59.3,
      3.0
     ],
     "diagnosis_top5_accuracy": [
      66.4,
      2.5
     ],
     "clinical_concept_recall": [
      26.3,
      0.2
     ],
     "reasoning_trace_recall": [
      56.8,
      0.5
     ],
     "reasoning_trace_precision": [
      57.9,
      1.4
     ],
     "reasoning_quality_recall": [
      18.5,
      0.8
     ],
     "action_concept_recall": [
      10.6,
      1.1
     ],
     "action_judge_recall": [
      37.3,
      0.6
     ],
     "action_precision": [
      25.4,
      1.0
     ],
     "active_hypothesis_add_llm_judge_recall": [
      19.2,
      0.6
     ],
     "added_precision": [
      45.0,
      1.7
     ],
     "active_hypothesis_drop_rate": [
      68.1,
      3.7
     ],
     "removed_precision": [
      16.0,
      4.3
     ],
     "evidence_type_macro_f1": [
      61.2,
      1.2
     ],
     "step_type_macro_f1": [
      41.5,
      2.8
     ],
     "tag_macro_f1": [
      36.9,
      2.4
     ],
     "relation_macro_f1": [
      57.4,
      0.4
     ]
    },
    "DeepSeek": {
     "final_dx_icd10_exact": [
      25.2,
      3.0
     ],
     "diagnosis_top1_accuracy": [
      46.3,
      2.4
     ],
     "diagnosis_top3_accuracy": [
      59.2,
      2.0
     ],
     "diagnosis_top5_accuracy": [
      64.8,
      1.9
     ],
     "clinical_concept_recall": [
      31.2,
      0.7
     ],
     "reasoning_trace_recall": [
      58.4,
      0.4
     ],
     "reasoning_trace_precision": [
      54.5,
      0.7
     ],
     "reasoning_quality_recall": [
      20.1,
      0.3
     ],
     "action_concept_recall": [
      10.9,
      0.7
     ],
     "action_judge_recall": [
      40.7,
      0.3
     ],
     "action_precision": [
      21.4,
      1.2
     ],
     "active_hypothesis_add_llm_judge_recall": [
      14.3,
      1.0
     ],
     "added_precision": [
      37.9,
      1.4
     ],
     "active_hypothesis_drop_rate": [
      53.5,
      4.8
     ],
     "removed_precision": [
      22.5,
      3.2
     ],
     "evidence_type_macro_f1": [
      58.5,
      1.3
     ],
     "step_type_macro_f1": [
      37.4,
      3.5
     ],
     "tag_macro_f1": [
      30.0,
      4.2
     ],
     "relation_macro_f1": [
      47.2,
      4.7
     ]
    },
    "Llama": {
     "final_dx_icd10_exact": [
      13.9,
      1.6
     ],
     "diagnosis_top1_accuracy": [
      29.2,
      2.7
     ],
     "diagnosis_top3_accuracy": [
      41.6,
      2.2
     ],
     "diagnosis_top5_accuracy": [
      48.3,
      2.1
     ],
     "clinical_concept_recall": [
      17.6,
      0.4
     ],
     "reasoning_trace_recall": [
      29.9,
      0.6
     ],
     "reasoning_trace_precision": [
      42.2,
      1.1
     ],
     "reasoning_quality_recall": [
      3.8,
      0.6
     ],
     "action_concept_recall": [
      8.7,
      1.2
     ],
     "action_judge_recall": [
      16.2,
      1.5
     ],
     "action_precision": [
      12.8,
      0.9
     ],
     "active_hypothesis_add_llm_judge_recall": [
      13.6,
      0.5
     ],
     "added_precision": [
      32.9,
      1.6
     ],
     "active_hypothesis_drop_rate": [
      33.3,
      2.8
     ],
     "removed_precision": [
      18.1,
      3.5
     ],
     "evidence_type_macro_f1": [
      17.6,
      1.8
     ],
     "step_type_macro_f1": [
      13.6,
      0.5
     ],
     "tag_macro_f1": [
      7.4,
      1.4
     ],
     "relation_macro_f1": [
      64.5,
      0.9
     ]
    },
    "Qwen9B": {
     "final_dx_icd10_exact": [
      22.8,
      1.7
     ],
     "diagnosis_top1_accuracy": [
      41.2,
      0.6
     ],
     "diagnosis_top3_accuracy": [
      53.5,
      0.4
     ],
     "diagnosis_top5_accuracy": [
      60.5,
      1.4
     ],
     "clinical_concept_recall": [
      22.2,
      0.6
     ],
     "reasoning_trace_recall": [
      49.0,
      0.5
     ],
     "reasoning_trace_precision": [
      53.1,
      1.9
     ],
     "reasoning_quality_recall": [
      11.8,
      0.4
     ],
     "action_concept_recall": [
      6.7,
      0.2
     ],
     "action_judge_recall": [
      28.7,
      1.0
     ],
     "action_precision": [
      21.1,
      0.3
     ],
     "active_hypothesis_add_llm_judge_recall": [
      9.5,
      0.6
     ],
     "added_precision": [
      33.6,
      0.8
     ],
     "active_hypothesis_drop_rate": [
      62.8,
      6.2
     ],
     "removed_precision": [
      14.8,
      5.0
     ],
     "evidence_type_macro_f1": [
      58.9,
      1.0
     ],
     "step_type_macro_f1": [
      38.0,
      5.7
     ],
     "tag_macro_f1": [
      30.4,
      2.0
     ],
     "relation_macro_f1": [
      85.5,
      0.8
     ]
    },
    "Qwen27B": {
     "final_dx_icd10_exact": [
      23.0,
      1.4
     ],
     "diagnosis_top1_accuracy": [
      41.0,
      1.8
     ],
     "diagnosis_top3_accuracy": [
      54.1,
      1.8
     ],
     "diagnosis_top5_accuracy": [
      60.2,
      0.2
     ],
     "clinical_concept_recall": [
      27.1,
      0.4
     ],
     "reasoning_trace_recall": [
      52.6,
      0.4
     ],
     "reasoning_trace_precision": [
      58.6,
      0.2
     ],
     "reasoning_quality_recall": [
      16.5,
      1.0
     ],
     "action_concept_recall": [
      10.5,
      0.3
     ],
     "action_judge_recall": [
      35.6,
      2.2
     ],
     "action_precision": [
      20.4,
      1.1
     ],
     "active_hypothesis_add_llm_judge_recall": [
      12.7,
      1.0
     ],
     "added_precision": [
      40.1,
      1.4
     ],
     "active_hypothesis_drop_rate": [
      58.6,
      2.7
     ],
     "removed_precision": [
      18.3,
      1.9
     ],
     "evidence_type_macro_f1": [
      62.8,
      5.4
     ],
     "step_type_macro_f1": [
      33.9,
      1.1
     ],
     "tag_macro_f1": [
      33.1,
      2.9
     ],
     "relation_macro_f1": [
      84.7,
      0.5
     ]
    },
    "Lingshu": {
     "final_dx_icd10_exact": [
      11.7,
      1.1
     ],
     "diagnosis_top1_accuracy": [
      31.3,
      2.5
     ],
     "diagnosis_top3_accuracy": [
      46.5,
      1.9
     ],
     "diagnosis_top5_accuracy": [
      56.0,
      1.8
     ],
     "clinical_concept_recall": [
      20.0,
      0.6
     ],
     "reasoning_trace_recall": [
      32.9,
      0.6
     ],
     "reasoning_trace_precision": [
      36.0,
      0.5
     ],
     "reasoning_quality_recall": [
      5.0,
      0.3
     ],
     "action_concept_recall": [
      4.8,
      0.3
     ],
     "action_judge_recall": [
      13.6,
      0.4
     ],
     "action_precision": [
      11.2,
      1.1
     ],
     "active_hypothesis_add_llm_judge_recall": [
      9.7,
      3.7
     ],
     "added_precision": [
      24.0,
      2.6
     ],
     "active_hypothesis_drop_rate": [
      33.7,
      0.5
     ],
     "removed_precision": [
      20.7,
      2.1
     ],
     "evidence_type_macro_f1": [
      52.5,
      2.8
     ],
     "step_type_macro_f1": [
      16.4,
      0.7
     ],
     "tag_macro_f1": [
      6.4,
      2.4
     ],
     "relation_macro_f1": [
      67.6,
      0.7
     ]
    },
    "Huatuo": {
     "final_dx_icd10_exact": [
      17.3,
      1.0
     ],
     "diagnosis_top1_accuracy": [
      34.2,
      1.9
     ],
     "diagnosis_top3_accuracy": [
      42.9,
      1.5
     ],
     "diagnosis_top5_accuracy": [
      47.0,
      1.9
     ],
     "clinical_concept_recall": [
      21.6,
      0.4
     ],
     "reasoning_trace_recall": [
      50.2,
      1.0
     ],
     "reasoning_trace_precision": [
      59.7,
      0.8
     ],
     "reasoning_quality_recall": [
      12.7,
      1.6
     ],
     "action_concept_recall": [
      11.6,
      1.1
     ],
     "action_judge_recall": [
      34.9,
      0.6
     ],
     "action_precision": [
      21.0,
      0.7
     ],
     "active_hypothesis_add_llm_judge_recall": [
      18.9,
      1.9
     ],
     "added_precision": [
      32.6,
      2.3
     ],
     "active_hypothesis_drop_rate": [
      62.1,
      6.1
     ],
     "removed_precision": [
      11.7,
      2.5
     ],
     "evidence_type_macro_f1": [
      61.4,
      3.1
     ],
     "step_type_macro_f1": [
      31.9,
      8.0
     ],
     "tag_macro_f1": [
      29.6,
      1.3
     ],
     "relation_macro_f1": [
      82.2,
      0.7
     ]
    },
    "MedGemma": {
     "final_dx_icd10_exact": [
      13.2,
      1.0
     ],
     "diagnosis_top1_accuracy": [
      29.1,
      1.8
     ],
     "diagnosis_top3_accuracy": [
      44.5,
      3.0
     ],
     "diagnosis_top5_accuracy": [
      52.6,
      3.6
     ],
     "clinical_concept_recall": [
      27.7,
      1.2
     ],
     "reasoning_trace_recall": [
      42.7,
      0.9
     ],
     "reasoning_trace_precision": [
      46.7,
      2.8
     ],
     "reasoning_quality_recall": [
      9.6,
      0.7
     ],
     "action_concept_recall": [
      3.3,
      1.4
     ],
     "action_judge_recall": [
      8.8,
      4.6
     ],
     "action_precision": [
      13.0,
      1.8
     ],
     "active_hypothesis_add_llm_judge_recall": [
      11.0,
      1.8
     ],
     "added_precision": [
      20.0,
      3.0
     ],
     "active_hypothesis_drop_rate": [
      28.9,
      3.9
     ],
     "removed_precision": [
      13.5,
      3.5
     ],
     "evidence_type_macro_f1": [
      24.7,
      1.5
     ],
     "step_type_macro_f1": [
      9.3,
      0.2
     ],
     "tag_macro_f1": [
      0.3,
      0.0
     ],
     "relation_macro_f1": [
      38.1,
      3.3
     ]
    }
   }
  },
  "RLR": {
   "cases": 184,
   "table": 14,
   "page": 25,
   "results": {
    "GPT": {
     "final_dx_icd10_exact": [
      24.3,
      20.6,
      28.2
     ],
     "diagnosis_top1_accuracy": [
      50.5,
      46.5,
      54.5
     ],
     "diagnosis_top3_accuracy": [
      63.5,
      59.2,
      67.6
     ],
     "diagnosis_top5_accuracy": [
      69.1,
      64.9,
      73.2
     ],
     "clinical_concept_recall": [
      25.8,
      24.6,
      27.0
     ],
     "reasoning_trace_recall": [
      59.5,
      57.7,
      61.2
     ],
     "reasoning_trace_precision": [
      55.5,
      53.7,
      57.4
     ],
     "reasoning_quality_recall": [
      20.0,
      18.6,
      21.4
     ],
     "action_concept_recall": [
      23.2,
      20.5,
      25.9
     ],
     "action_judge_recall": [
      56.7,
      53.9,
      59.4
     ],
     "action_precision": [
      22.1,
      20.0,
      24.3
     ],
     "active_hypothesis_add_llm_judge_recall": [
      23.8,
      21.3,
      26.2
     ],
     "added_precision": [
      49.0,
      45.6,
      52.5
     ],
     "active_hypothesis_drop_rate": [
      58.8,
      53.1,
      64.4
     ],
     "removed_precision": [
      36.9,
      32.6,
      41.1
     ],
     "evidence_type_macro_f1": [
      66.5,
      64.8,
      67.8
     ],
     "step_type_macro_f1": [
      41.0,
      40.3,
      50.8
     ],
     "tag_macro_f1": [
      44.2,
      43.7,
      49.1
     ],
     "relation_macro_f1": [
      87.4,
      85.9,
      88.8
     ]
    },
    "Claude": {
     "final_dx_icd10_exact": [
      23.9,
      20.1,
      27.9
     ],
     "diagnosis_top1_accuracy": [
      47.4,
      43.4,
      51.6
     ],
     "diagnosis_top3_accuracy": [
      64.1,
      59.9,
      68.4
     ],
     "diagnosis_top5_accuracy": [
      70.0,
      65.8,
      74.2
     ],
     "clinical_concept_recall": [
      36.5,
      35.0,
      37.9
     ],
     "reasoning_trace_recall": [
      75.8,
      73.6,
      77.9
     ],
     "reasoning_trace_precision": [
      50.6,
      48.7,
      52.4
     ],
     "reasoning_quality_recall": [
      33.1,
      31.3,
      34.9
     ],
     "action_concept_recall": [
      30.3,
      27.6,
      33.1
     ],
     "action_judge_recall": [
      69.9,
      67.5,
      72.3
     ],
     "action_precision": [
      20.7,
      18.1,
      22.3
     ],
     "active_hypothesis_add_llm_judge_recall": [
      42.2,
      40.1,
      44.2
     ],
     "added_precision": [
      41.4,
      39.5,
      43.2
     ],
     "active_hypothesis_drop_rate": [
      59.0,
      55.1,
      63.0
     ],
     "removed_precision": [
      27.8,
      24.7,
      31.0
     ],
     "evidence_type_macro_f1": [
      66.3,
      64.4,
      67.6
     ],
     "step_type_macro_f1": [
      38.8,
      38.3,
      47.9
     ],
     "tag_macro_f1": [
      41.8,
      41.4,
      46.3
     ],
     "relation_macro_f1": [
      88.2,
      86.9,
      89.5
     ]
    },
    "Grok": {
     "final_dx_icd10_exact": [
      22.5,
      19.1,
      25.9
     ],
     "diagnosis_top1_accuracy": [
      43.4,
      39.7,
      47.2
     ],
     "diagnosis_top3_accuracy": [
      56.7,
      52.4,
      61.0
     ],
     "diagnosis_top5_accuracy": [
      62.8,
      58.5,
      67.2
     ],
     "clinical_concept_recall": [
      22.8,
      21.8,
      23.9
     ],
     "reasoning_trace_recall": [
      50.1,
      48.4,
      51.8
     ],
     "reasoning_trace_precision": [
      52.1,
      50.3,
      54.0
     ],
     "reasoning_quality_recall": [
      15.7,
      14.6,
      16.9
     ],
     "action_concept_recall": [
      11.1,
      9.3,
      13.0
     ],
     "action_judge_recall": [
      31.0,
      28.5,
      33.5
     ],
     "action_precision": [
      25.9,
      23.9,
      27.9
     ],
     "active_hypothesis_add_llm_judge_recall": [
      17.9,
      16.3,
      19.4
     ],
     "added_precision": [
      46.3,
      43.5,
      49.1
     ],
     "active_hypothesis_drop_rate": [
      69.7,
      65.9,
      73.4
     ],
     "removed_precision": [
      21.7,
      19.0,
      24.5
     ],
     "evidence_type_macro_f1": [
      65.3,
      63.4,
      66.6
     ],
     "step_type_macro_f1": [
      38.9,
      38.2,
      48.1
     ],
     "tag_macro_f1": [
      43.7,
      43.2,
      48.6
     ],
     "relation_macro_f1": [
      58.4,
      57.5,
      59.4
     ]
    },
    "Kimi": {
     "final_dx_icd10_exact": [
      22.1,
      18.9,
      25.3
     ],
     "diagnosis_top1_accuracy": [
      42.6,
      38.8,
      46.6
     ],
     "diagnosis_top3_accuracy": [
      58.0,
      54.0,
      62.1
     ],
     "diagnosis_top5_accuracy": [
      64.4,
      60.3,
      68.5
     ],
     "clinical_concept_recall": [
      26.0,
      24.7,
      27.2
     ],
     "reasoning_trace_recall": [
      55.3,
      53.4,
      57.0
     ],
     "reasoning_trace_precision": [
      51.3,
      49.4,
      53.2
     ],
     "reasoning_quality_recall": [
      18.6,
      17.4,
      19.9
     ],
     "action_concept_recall": [
      13.2,
      11.0,
      15.4
     ],
     "action_judge_recall": [
      36.3,
      33.6,
      39.1
     ],
     "action_precision": [
      19.1,
      17.5,
      20.8
     ],
     "active_hypothesis_add_llm_judge_recall": [
      18.2,
      16.6,
      19.8
     ],
     "added_precision": [
      45.1,
      42.1,
      48.1
     ],
     "active_hypothesis_drop_rate": [
      69.6,
      66.1,
      73.1
     ],
     "removed_precision": [
      20.4,
      17.9,
      23.1
     ],
     "evidence_type_macro_f1": [
      60.5,
      58.6,
      65.7
     ],
     "step_type_macro_f1": [
      35.3,
      34.8,
      47.2
     ],
     "tag_macro_f1": [
      38.5,
      38.0,
      42.6
     ],
     "relation_macro_f1": [
      57.3,
      56.4,
      58.3
     ]
    },
    "DeepSeek": {
     "final_dx_icd10_exact": [
      19.9,
      16.5,
      23.4
     ],
     "diagnosis_top1_accuracy": [
      44.4,
      40.9,
      48.1
     ],
     "diagnosis_top3_accuracy": [
      56.5,
      52.4,
      60.6
     ],
     "diagnosis_top5_accuracy": [
      61.7,
      57.7,
      65.9
     ],
     "clinical_concept_recall": [
      30.5,
      29.2,
      31.9
     ],
     "reasoning_trace_recall": [
      56.9,
      55.0,
      58.8
     ],
     "reasoning_trace_precision": [
      49.8,
      48.0,
      51.6
     ],
     "reasoning_quality_recall": [
      20.1,
      18.7,
      21.6
     ],
     "action_concept_recall": [
      13.7,
      11.7,
      15.7
     ],
     "action_judge_recall": [
      38.6,
      36.1,
      41.2
     ],
     "action_precision": [
      19.0,
      17.5,
      20.6
     ],
     "active_hypothesis_add_llm_judge_recall": [
      14.4,
      13.0,
      15.8
     ],
     "added_precision": [
      45.0,
      42.2,
      47.9
     ],
     "active_hypothesis_drop_rate": [
      63.3,
      59.2,
      67.3
     ],
     "removed_precision": [
      28.9,
      25.8,
      32.1
     ],
     "evidence_type_macro_f1": [
      59.4,
      57.7,
      65.4
     ],
     "step_type_macro_f1": [
      36.0,
      35.4,
      47.3
     ],
     "tag_macro_f1": [
      37.4,
      36.8,
      42.1
     ],
     "relation_macro_f1": [
      43.0,
      42.4,
      58.0
     ]
    },
    "Llama": {
     "final_dx_icd10_exact": [
      16.1,
      13.4,
      18.9
     ],
     "diagnosis_top1_accuracy": [
      33.8,
      30.2,
      37.6
     ],
     "diagnosis_top3_accuracy": [
      47.0,
      42.5,
      51.5
     ],
     "diagnosis_top5_accuracy": [
      54.2,
      49.5,
      58.9
     ],
     "clinical_concept_recall": [
      19.4,
      18.3,
      20.5
     ],
     "reasoning_trace_recall": [
      31.4,
      29.9,
      32.9
     ],
     "reasoning_trace_precision": [
      38.5,
      36.6,
      40.5
     ],
     "reasoning_quality_recall": [
      4.0,
      3.3,
      4.6
     ],
     "action_concept_recall": [
      10.1,
      8.5,
      11.8
     ],
     "action_judge_recall": [
      16.6,
      14.7,
      18.5
     ],
     "action_precision": [
      7.7,
      6.8,
      8.6
     ],
     "active_hypothesis_add_llm_judge_recall": [
      13.4,
      11.8,
      15.1
     ],
     "added_precision": [
      32.9,
      30.1,
      35.8
     ],
     "active_hypothesis_drop_rate": [
      45.6,
      41.7,
      49.3
     ],
     "removed_precision": [
      14.9,
      13.0,
      17.0
     ],
     "evidence_type_macro_f1": [
      19.4,
      18.7,
      26.9
     ],
     "step_type_macro_f1": [
      13.5,
      13.0,
      14.6
     ],
     "tag_macro_f1": [
      11.4,
      10.4,
      12.8
     ],
     "relation_macro_f1": [
      64.3,
      62.0,
      66.5
     ]
    },
    "Qwen9B": {
     "final_dx_icd10_exact": [
      20.0,
      17.1,
      23.0
     ],
     "diagnosis_top1_accuracy": [
      40.9,
      37.1,
      44.9
     ],
     "diagnosis_top3_accuracy": [
      54.2,
      49.5,
      58.9
     ],
     "diagnosis_top5_accuracy": [
      60.1,
      55.5,
      64.7
     ],
     "clinical_concept_recall": [
      23.0,
      22.0,
      24.1
     ],
     "reasoning_trace_recall": [
      49.2,
      47.6,
      50.8
     ],
     "reasoning_trace_precision": [
      46.6,
      44.8,
      48.5
     ],
     "reasoning_quality_recall": [
      11.6,
      10.6,
      12.7
     ],
     "action_concept_recall": [
      7.7,
      6.1,
      9.3
     ],
     "action_judge_recall": [
      26.4,
      24.1,
      28.7
     ],
     "action_precision": [
      20.0,
      18.1,
      22.1
     ],
     "active_hypothesis_add_llm_judge_recall": [
      9.0,
      7.8,
      10.3
     ],
     "added_precision": [
      35.0,
      32.1,
      37.9
     ],
     "active_hypothesis_drop_rate": [
      69.4,
      65.5,
      73.3
     ],
     "removed_precision": [
      19.7,
      17.2,
      22.4
     ],
     "evidence_type_macro_f1": [
      59.1,
      57.2,
      60.5
     ],
     "step_type_macro_f1": [
      35.1,
      34.6,
      46.1
     ],
     "tag_macro_f1": [
      31.9,
      31.4,
      36.6
     ],
     "relation_macro_f1": [
      85.5,
      84.1,
      86.9
     ]
    },
    "Qwen27B": {
     "final_dx_icd10_exact": [
      22.0,
      18.8,
      25.4
     ],
     "diagnosis_top1_accuracy": [
      42.3,
      38.9,
      45.9
     ],
     "diagnosis_top3_accuracy": [
      55.8,
      51.5,
      60.1
     ],
     "diagnosis_top5_accuracy": [
      62.8,
      58.5,
      67.1
     ],
     "clinical_concept_recall": [
      29.2,
      28.1,
      30.4
     ],
     "reasoning_trace_recall": [
      54.6,
      53.0,
      56.3
     ],
     "reasoning_trace_precision": [
      51.4,
      49.5,
      53.3
     ],
     "reasoning_quality_recall": [
      18.6,
      17.2,
      20.1
     ],
     "action_concept_recall": [
      15.8,
      13.5,
      18.2
     ],
     "action_judge_recall": [
      37.0,
      34.4,
      39.7
     ],
     "action_precision": [
      18.7,
      17.2,
      20.4
     ],
     "active_hypothesis_add_llm_judge_recall": [
      13.3,
      11.9,
      14.7
     ],
     "added_precision": [
      43.2,
      40.3,
      46.1
     ],
     "active_hypothesis_drop_rate": [
      64.9,
      61.0,
      68.8
     ],
     "removed_precision": [
      24.9,
      22.0,
      28.0
     ],
     "evidence_type_macro_f1": [
      59.9,
      58.2,
      65.5
     ],
     "step_type_macro_f1": [
      32.7,
      32.1,
      38.5
     ],
     "tag_macro_f1": [
      36.6,
      36.0,
      41.0
     ],
     "relation_macro_f1": [
      86.3,
      84.8,
      87.7
     ]
    },
    "Lingshu": {
     "final_dx_icd10_exact": [
      11.0,
      8.9,
      13.2
     ],
     "diagnosis_top1_accuracy": [
      27.4,
      23.9,
      31.0
     ],
     "diagnosis_top3_accuracy": [
      38.4,
      34.3,
      42.8
     ],
     "diagnosis_top5_accuracy": [
      44.1,
      39.8,
      48.5
     ],
     "clinical_concept_recall": [
      20.3,
      19.4,
      21.3
     ],
     "reasoning_trace_recall": [
      32.6,
      31.0,
      34.2
     ],
     "reasoning_trace_precision": [
      37.5,
      35.5,
      39.6
     ],
     "reasoning_quality_recall": [
      5.2,
      4.5,
      6.0
     ],
     "action_concept_recall": [
      6.1,
      4.7,
      7.5
     ],
     "action_judge_recall": [
      11.9,
      10.0,
      13.9
     ],
     "action_precision": [
      8.5,
      7.1,
      9.9
     ],
     "active_hypothesis_add_llm_judge_recall": [
      10.6,
      9.2,
      12.1
     ],
     "added_precision": [
      31.9,
      29.1,
      34.9
     ],
     "active_hypothesis_drop_rate": [
      33.3,
      29.3,
      37.3
     ],
     "removed_precision": [
      21.0,
      18.3,
      23.7
     ],
     "evidence_type_macro_f1": [
      52.6,
      50.7,
      54.0
     ],
     "step_type_macro_f1": [
      16.4,
      15.9,
      17.7
     ],
     "tag_macro_f1": [
      9.5,
      8.6,
      10.9
     ],
     "relation_macro_f1": [
      67.1,
      65.0,
      69.1
     ]
    },
    "Huatuo": {
     "final_dx_icd10_exact": [
      17.5,
      14.5,
      20.7
     ],
     "diagnosis_top1_accuracy": [
      37.0,
      33.3,
      40.8
     ],
     "diagnosis_top3_accuracy": [
      46.4,
      42.1,
      50.8
     ],
     "diagnosis_top5_accuracy": [
      51.0,
      46.3,
      55.8
     ],
     "clinical_concept_recall": [
      22.5,
      21.5,
      23.5
     ],
     "reasoning_trace_recall": [
      48.9,
      47.1,
      50.8
     ],
     "reasoning_trace_precision": [
      51.9,
      49.7,
      54.1
     ],
     "reasoning_quality_recall": [
      13.2,
      12.1,
      14.4
     ],
     "action_concept_recall": [
      12.2,
      10.1,
      14.3
     ],
     "action_judge_recall": [
      32.6,
      30.0,
      35.3
     ],
     "action_precision": [
      16.7,
      15.2,
      18.3
     ],
     "active_hypothesis_add_llm_judge_recall": [
      19.9,
      18.3,
      21.6
     ],
     "added_precision": [
      36.3,
      34.0,
      38.7
     ],
     "active_hypothesis_drop_rate": [
      68.5,
      65.0,
      71.9
     ],
     "removed_precision": [
      17.1,
      15.0,
      19.3
     ],
     "evidence_type_macro_f1": [
      62.4,
      60.6,
      63.6
     ],
     "step_type_macro_f1": [
      33.0,
      32.3,
      37.2
     ],
     "tag_macro_f1": [
      29.1,
      28.8,
      33.3
     ],
     "relation_macro_f1": [
      81.9,
      80.3,
      83.5
     ]
    },
    "MedGemma": {
     "final_dx_icd10_exact": [
      13.6,
      11.2,
      16.1
     ],
     "diagnosis_top1_accuracy": [
      32.5,
      28.8,
      36.2
     ],
     "diagnosis_top3_accuracy": [
      45.0,
      40.5,
      49.4
     ],
     "diagnosis_top5_accuracy": [
      52.7,
      48.1,
      57.3
     ],
     "clinical_concept_recall": [
      27.1,
      25.9,
      28.3
     ],
     "reasoning_trace_recall": [
      42.7,
      40.9,
      44.5
     ],
     "reasoning_trace_precision": [
      43.1,
      41.1,
      45.1
     ],
     "reasoning_quality_recall": [
      9.5,
      8.4,
      10.5
     ],
     "action_concept_recall": [
      5.9,
      4.6,
      7.2
     ],
     "action_judge_recall": [
      11.0,
      9.2,
      12.9
     ],
     "action_precision": [
      13.0,
      11.0,
      14.9
     ],
     "active_hypothesis_add_llm_judge_recall": [
      11.8,
      10.2,
      13.4
     ],
     "added_precision": [
      25.0,
      22.4,
      27.6
     ],
     "active_hypothesis_drop_rate": [
      27.9,
      23.9,
      32.0
     ],
     "removed_precision": [
      20.5,
      17.7,
      22.3
     ],
     "evidence_type_macro_f1": [
      21.1,
      20.3,
      29.4
     ],
     "step_type_macro_f1": [
      9.1,
      8.8,
      10.5
     ],
     "tag_macro_f1": [
      4.3,
      3.1,
      5.7
     ],
     "relation_macro_f1": [
      32.4,
      31.4,
      66.0
     ]
    }
   }
  }
 }
};
