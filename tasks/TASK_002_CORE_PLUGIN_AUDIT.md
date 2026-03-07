# TASK 002
## Audit ccg-core Plugin

Specialist:
plugin-architect.md

Context:
The project contains a base plugin:
plugins/ccg-core

Objective:
Review the current state of ccg-core and determine whether it is ready to act as the main infrastructure plugin.

Location:
plugins/ccg-core/

Files Allowed to Modify:
None

Files NOT Allowed to Modify:
All files are read-only for this task.

Requirements:
Analyze:
- bootstrap logic
- autoloader
- Plugin.php
- helper structure
- assets loading
- REST/router structure
- taxonomy/post type registrar structure

Output:
- what is already good
- what is missing
- what should remain in ccg-core
- what should NOT be moved into ccg-core

Constraints:
No code changes.

Definition of Done:
A clear technical report is produced.