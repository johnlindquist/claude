#!/usr/bin/env bun

interface StatusLineInput {
  model: {
    id: string;
    display_name: string;
  };
  workspace: {
    current_dir: string;
    project_dir: string;
  };
}

try {
  const input: StatusLineInput = await Bun.stdin.json();

  const model = input.model?.display_name || input.model?.id || "Claude";
  const cwd = input.workspace?.current_dir || process.cwd();

  // Get git branch
  const proc = Bun.spawn(["git", "branch", "--show-current"], {
    cwd,
    stdout: "pipe",
    stderr: "pipe",
  });

  const branch = (await new Response(proc.stdout).text()).trim() || "no branch";

  console.log(`${model} | ${branch}`);
} catch {
  console.log("Claude");
}
