<script lang="ts">
  import QueryWorkflow from "../api/workflows/query.ts?raw";
  import ResetWorkflow from "../api/workflows/reset.ts?raw";
  import SignalWorkflow from "../api/workflows/signal.ts?raw";
  import SleepWorkflow from "../api/workflows/sleep.ts?raw";
  import UpdateWorkflow from "../api/workflows/update.ts?raw";
  import AboutMe from "./slides/about-me.svelte";
  import GameOfLifeIntro from "./slides/game-of-life-intro.svelte";
  import List from "./slides/list.svelte";
  import Splash from "./slides/splash.svelte";
  import TemporalFrame from "./slides/temporal-frame.svelte";
  import TitleSlide from "./slides/title-slide.svelte";
  import WorkflowFile from "./slides/workflow-file.svelte";

  const tableOfContents = {
    title: "Table of Contents",
    list: [
      {
        item: "Introduction to Temporalio",
        subitems: ["What is Temporal.io?", "What does Uphold use it for?"],
      },
      {
        item: "The core concepts of Temporal.io",
        subitems: ["Workflows", "Activities"],
      },
      { item: "Interactive demos" },
    ],
  };

  const rugpullWorfklow = `
@workflow.defn
class RugPullWorkflow:
    @workflow.run
    async def run(self, token_name):
        await workflow.execute_activity(deploy_token_contract, token_name)
        await workflow.execute_activity(hype_on_twitter, token_name)
        await workflow.execute_activity(airdrop_to_influencers, token_name)

        price = 0
        while price < 1000:
            price = await workflow.execute_activity(check_token_price, token_name)
            await workflow.sleep(10)  # let the FOMO cook

        await workflow.execute_activity(dump_liquidity_pool, token_name)

        try:
            await workflow.execute_activity(delete_socials, token_name)
            await workflow.execute_activity(vanish_off_chain)
        except:
            await workflow.execute_activity(find_crypto_lawyer)
            await workflow.execute_activity(send_apology_letter)
            await workflow.execute_activity(serve_time)
`;

  const whatIsTemporal = {
    title: "What is temporal?",
    list: [
      {
        item: "Platform for building reliable, scalable applications",
      },
      {
        item: "Guarantees durable execution of your code—even across failures",
      },
      {
        item: "Lets you focus on business logic, not error handling",
      },
      {
        item: "Write workflows in your favorite language (Go, Java, TypeScript, Python, .NET, etc.)",
      },
      {
        item: "Applications can run for days, weeks, or years without interruption",
      },
    ],
  };

  const whereWeUseTemporal = {
    title: "What does Uphold use it for?",
    items: [
      {
        item: "Payment provider integrations",
      },
      {
        item: "Know Your Customer (KYC)",
      },
      {
        item: "Gamification rewards",
      },
      {
        item: "Managing subscriptions",
      },
      {
        item: "... and many more (or soon to come)!",
      },
    ],
  };

  const workflows = {
    title: "Workflows",
    items: [
      { item: "Define the sequence of steps for a business process" },
      { item: "Written in regular code, not visual tools" },
      { item: "Control the order, timing, and coordination of tasks" },
      { item: "Keep state over time, even across restarts or failures" },
    ],
  };

  const activities = {
    title: "Activities",
    items: [
      { item: "Represent individual tasks within a Workflow" },
      {
        item: "Handle operations that interact with external systems (like databases, APIs, or emails",
      },
      { item: "Automatically retried if they fail" },
      {
        item: "Can be scheduled and executed independently from the workflow code",
      },
    ],
  };

  const workflowQuery = {
    title: "Querying a Workflow",
    items: [
      { item: "Get information from inside a running Workflow" },
      { item: "Queries cannot change the workflow state" },
      { item: "A good fit for checking progress, status, or internal values" },
    ],
  };

  const workflowSignal = {
    title: "Signaling a Workflow",
    items: [
      { item: "Send a message or event into a running Workflow" },
      {
        item: "Happens separately from execution, without stopping the main loop",
      },
      {
        item: "Useful for user actions, system events, or status changes that need to notify a workflow without waiting for a response",
      },
    ],
  };

  const workflowUpdate = {
    title: "Updating a Workflow",
    items: [
      { item: "Ask the workflow to make a specific change" },
      { item: "Workflow checks the update request and sends a response" },
      {
        item: "Useful for when you need to change workflow state and get an immediate result or confirmation back",
      },
    ],
  };

  const workflowReset = {
    title: "Resetting a Workflow",
    items: [
      { item: "Rewind a workflow to an earlier point in its history" },
      { item: "Retry from a clean state after failure or bad input" },
      { item: "Workflow keeps a full event history before and after reset" },
    ],
  };
</script>

<Splash></Splash>
<AboutMe></AboutMe>
<List title={tableOfContents.title} list={tableOfContents.list}></List>
<TitleSlide title="Introduction To Temporal.io"></TitleSlide>
<List title={whatIsTemporal.title} list={whatIsTemporal.list}></List>
<List title={whereWeUseTemporal.title} list={whereWeUseTemporal.items}></List>
<TitleSlide title="The core concepts of Temporal.io"></TitleSlide>
<List title={workflows.title} list={workflows.items}></List>
<List title={activities.title} list={activities.items}></List>
<WorkflowFile
  language="py"
  title="A Real World Example of a Workflow"
  fileContent={rugpullWorfklow}
  lineNumbers="|1-4|5-7|9-12|14|16-18|19-22"
></WorkflowFile>
<TitleSlide title="Interactive demos"></TitleSlide>
<GameOfLifeIntro></GameOfLifeIntro>
<WorkflowFile
  language="ts"
  title="Initial Workflow"
  fileContent={SleepWorkflow}
  lineNumbers="|9-17|10|12-16|13|15|12-16"
></WorkflowFile>
<TemporalFrame type="sleep" title="Initial Workflow"></TemporalFrame>
<List title={workflowQuery.title} list={workflowQuery.items}></List>
<WorkflowFile
  language="ts"
  title="Querying a Workflow"
  fileContent={QueryWorkflow}
  lineNumbers="|11-23|14-16"
></WorkflowFile>
<TemporalFrame type="query" title="Querying a Workflow"></TemporalFrame>
<List title={workflowSignal.title} list={workflowSignal.items}></List>
<WorkflowFile
  language="ts"
  title="Signaling a Workflow"
  fileContent={SignalWorkflow}
  lineNumbers="|16-37|24-26|25|28-36|29|31|33|35"
></WorkflowFile>
<TemporalFrame type="signal" title="Signaling a Workflow"></TemporalFrame>
<List title={workflowUpdate.title} list={workflowUpdate.items}></List>
<WorkflowFile
  language="ts"
  title="Updating a Workflow"
  fileContent={UpdateWorkflow}
  lineNumbers="|12-32|19-23|19|20|22|25-31|26|28|30"
></WorkflowFile>
<TemporalFrame type="update" title="Updating a Workflow"></TemporalFrame>
<List title={workflowReset.title} list={workflowReset.items}></List>
<WorkflowFile
  language="ts"
  title="Resetting a Workflow"
  fileContent={ResetWorkflow}
  lineNumbers="|13-27|20|21|23|26"
></WorkflowFile>
<TemporalFrame type="reset" maxGenerations={10} title="Resetting a Workflow"
></TemporalFrame>
<TitleSlide title="Thank you for listening!"></TitleSlide>
