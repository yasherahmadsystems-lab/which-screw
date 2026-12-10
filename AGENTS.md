# Frameforge chat handoff

**Frameforge build** runs every remaining checkpoint in one go. Coordinate independent frontend, artwork and backend work in parallel when requested. Verify, commit and push meaningful milestones without pausing between them. GitHub target: `yasherahmadsystems-lab/which-screw`. Supabase target: `frameforge`, ref `gqipghgyhpwljobwmovt`. Use the implementation plan's deadline path below.

When the user says **Frameforge next**, read `plans/frameforge/plan.md`, including the checkpoint table and the instructions for the current step. Inspect Git history, branch and working tree. Resume the earliest unfinished checkpoint. Perform that step, use its listed skills, run its checks, record the results in the plan and commit the scoped changes. Report the commit hash, checks, and next step. End the turn at that checkpoint.

If the row and Git history disagree, inspect the relevant diff and recover the existing work before advancing. A failed check or commit keeps the checkpoint open. Preserve unrelated edits. Follow the plan's final release instructions after all seven commits exist.

Build and test in the local Frameforge checkout (`D:\SUPABASE` on this machine). Commit each verified step locally. Push the implementation branch to the agreed GitHub repository after steps 3, 5 and 7, and before moving work to another machine. Report the local commit and last verified pushed commit in each handoff. Confirm the destination once if it is ambiguous. Normal pushes to that target are part of the workflow.
