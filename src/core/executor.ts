export class Executor {
  async execute(task: () => Promise<any>) {
    try {
      const result = await task();
      return { status: "ok", result };
    } catch (error) {
      return { status: "error", error };
    }
  }
}
