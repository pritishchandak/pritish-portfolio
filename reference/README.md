# Reference documents

Keep your source CVs here (for example the three resumes the master data was built from). Everything in this folder **except this README is git-ignored**, so CVs containing phone numbers and other personal details are never published.

The structured career data in `src/data/` was extracted from:

| Source id | File |
| --- | --- |
| `rai-resume` | `Pritish_Chandak_Resume_RAI_TPM.html` and `PritishChandak_Responsible AI Product Leader Solution Architect.pdf` |
| `tech-cv` | `PRITISH_CHANDAK_Resume_Technology_LeaderShip_DataEngineering_IoT_AWS_Azure_LeadArchitect.docx` |
| `solution-cv` | `PRITISH_CHANDAK_SolutionArchitect_CV_AI_Multi_Cloud_Data_Engineering.docx` |

Every employment, project, achievement and certification carries a `sources` array of those ids. Add a new source in `src/data/master-profile.json` before citing it.

See `MISSING_INFORMATION.md` (local only) for ambiguities and information that still needs your confirmation.
