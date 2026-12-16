"""All six narrations. Each line: (text, pause before, optional subtitle/asr text). Writes <film>/voice/lines.json if changed."""
import json, os
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INTRO = 'AI security frameworks, explained.'
F = {
'mitre-atlas': [
 (INTRO + ' This one is MITRE Atlas.', .5, INTRO + ' This one is MITRE ATLAS.'),
 ('Atlas maps how real attackers go after AI systems, from real incidents and red-team research.', .6, 'ATLAS maps how real attackers go after AI systems, from real incidents and red-team research.'),
 ('Picture it as a metro map. Sixteen tactics are the stations, from reconnaissance to impact, and two hundred and thirty-five techniques are the ways between them.', .7),
 ("Let's ride one line. The target: a company's support assistant, which answers from the help pages it has indexed.", 1.0),
 ('Reconnaissance. The attacker finds out which pages the assistant indexes.', .8),
 ('Resource development. They write a page that looks like a normal help article, with instructions hidden inside.', .5),
 ('Initial access. They get it onto a public page the assistant reads.', .5),
 ('Execution. A customer asks a question. The assistant pulls in the page and follows the hidden prompt. That is prompt injection.', .6),
 ('Persistence. The page stays in the index, so it fires again for every customer who asks. That is R A G poisoning.', .6, 'Persistence. The page stays in the index, so it fires again for every customer who asks. That is RAG poisoning.'),
 ("Exfiltration. The assistant uses its email tool to send the customer's account details out.", .6),
 ('Impact. Real customers are harmed, and so is trust in the company.', .6),
 ('Now the defences. Each mitigation is a signal that can close a station.', 1.2),
 ('Check what gets indexed, and screen retrieved text before the model acts on it.', .5),
 ('Limit which tools the assistant may call, and ask a person before data leaves.', .5),
 ('Close one station, and the journey stops.', .6),
 ('Use Atlas to plan red-team tests, and to see which stations your defences already cover.', .9, 'Use ATLAS to plan red-team tests, and to see which stations your defences already cover.'),
],
'google-saif': [
 (INTRO + " This one is Google's Secure AI Framework, safe.", .5, INTRO + " This one is Google's Secure AI Framework, SAIF."),
 ('Safe draws an AI system the way an engineer would: four areas, from the data to the product, with twelve components.', .6, 'SAIF draws an AI system the way an engineer would: four areas, from the data to the product, with twelve components.'),
 ('On that drawing it marks fifteen risks, each where it gets in, and twenty-four controls, each with who can apply them.', .6),
 ("Let's draw one system: a support assistant that answers customers, and can issue refunds.", 1.0),
 ('Area one, data. Sources are collected, filtered, and become the training data.', .8),
 ('Risk: data poisoning. A few bad records teach the model a hidden behaviour. The fix: sanitize the training data, and know where every record came from.', .5),
 ('Area two, infrastructure. The code, the training jobs, the storage, and the serving stack.', .9),
 ("Risks: someone tampers with the model's source, steals its weights, or swaps the model in production. The fix: an inventory, access controls, integrity checks, and secure-by-default tooling.", .5, "Risks: someone tampers with the model's source, steals its weights, or swaps the model in production. The fix: an inventory, access controls, integrity checks, and secure-by-default tooling."),
 ('Area three, the model, with input handling in front, and output handling behind.', .9),
 ('Risk: prompt injection. A message hides an instruction, and the model follows it. The fix: validate inputs, validate outputs, and test against attacks.', .5),
 ('Area four, the application. Here the assistant becomes an agent, with tools and memory.', .9),
 ('Risk: rogue actions. The agent issues a refund nobody asked for. The fix: agent permissions, user approval for actions that matter, and observability, so every action can be reviewed.', .5),
 ('Every risk on the drawing has an owner. The team that builds the model can fix some, the team that uses it fixes others, and six need both.', 1.0),
 ('Under all of it sit assurance and governance: red teaming, threat detection, incident response, and policy. They apply to every risk.', .8),
 ('Know where each risk gets in, and who closes it.', .9),
],
'nist-ai-rmf': [
 (INTRO + ' This one is the NIST AI Risk Management Framework.', .5),
 ("It's voluntary, and it describes outcomes, not a checklist.", .6),
 ('Its core is four functions: govern, map, measure and manage. Under them sit nineteen categories and seventy-two subcategories.', .7),
 ("Let's follow a team that wants to ship a support chatbot.", 1.0),
 ('Govern comes first, and stays underneath everything: who owns AI risk, what the policies are, and how people are trained.', .7),
 ('Map. Understand the context: who will use the chatbot, what could go wrong, and for whom.', .8),
 ("Measure. Test it: how often it's wrong, whether it leaks data, whether it treats people fairly.", .7),
 ('Manage. Act on what you found: fix the biggest risks, decide which ones to accept, and plan for incidents.', .7),
 ('Then go round again. Every release, every new use, the loop turns, with govern holding it together.', .9),
 ('The aim is trustworthy AI. NIST describes it with seven characteristics.', 1.0),
 ('Valid and reliable. Safe. Secure and resilient. Explainable. Privacy-enhanced. Fair. And accountable and transparent.', .4),
 ('A draft version two is out for comment. Version one is the one in force today.', .9),
 ('Govern underneath. Map, measure and manage around it.', .8),
],
'nist-ai-600-1': [
 (INTRO + ' This one is NIST AI six hundred dash one, the Generative AI Profile.', .5, INTRO + ' This one is NIST AI 600-1, the Generative AI Profile.'),
 ('It applies the AI Risk Management Framework to generative AI.', .6),
 ('It names twelve risks that generative AI creates or makes worse.', .7),
 ('Some are about what the model says: confabulation, dangerous or hateful content, obscene and abusive content, and help with chemical, biological, radiological or nuclear weapons.', .9),
 ('Some are about people and society: harmful bias, information integrity, and how humans and AI work together.', .7),
 ('Two are about data: privacy, and intellectual property.', .6),
 ('And three are about the system: information security, the value chain of third-party parts, and environmental impact.', .6),
 ('For these twelve risks, it suggests two hundred and twelve actions.', 1.0),
 ('Each action sits under one of the four AI RMF functions. Measure gets the most: seventy-two.', .7),
 ('And information integrity is the risk with the most actions: seventy-three.', .7),
 ('Four themes run through them: governance, content provenance, testing before release, and incident disclosure.', .9),
 ('Twelve risks. Two hundred and twelve actions. One framework underneath.', .9),
],
'iso-42001': [
 (INTRO + ' This one is I S O forty-two thousand and one.', .5, INTRO + ' This one is ISO/IEC 42001.'),
 ("It's the standard you can be certified against, for an AI management system.", .6),
 ('Read it like an assembly manual. Clauses four to ten are the steps, in a plan, do, check, act loop.', .7),
 ('Step four: context. Who cares about your AI, and what is in scope.', 1.0),
 ('Step five: leadership. Top management sets an AI policy, and owns it.', .5),
 ('Step six: planning. Assess the AI risks, decide how to treat them, and set objectives.', .5),
 ('Step seven: support. People, skills, documents, and awareness.', .5),
 ('Step eight: operation. Run the plan, including an impact assessment for each AI system.', .6),
 ('Step nine: performance evaluation. Monitor, audit internally, and review as management.', .6),
 ("Step ten: improvement. Fix what's wrong, and keep getting better.", .6),
 ('The parts list is Annex A: thirty-eight controls in nine groups, from AI policy and data to third-party relationships.', 1.0),
 ('You consider every control, and record which ones you apply, and why, in a statement of applicability.', .6),
 ('A management system that runs the loop, and a parts list to treat what it finds.', .9),
],
'csa-maestro': [
 (INTRO + ' This one is Maestro, from the Cloud Security Alliance.', .5, INTRO + ' This one is MAESTRO, from the Cloud Security Alliance.'),
 ("It's a way to threat-model AI agents.", .6),
 ('Take an agent system apart, and you get seven layers.', .7),
 ('Layer one, foundation models. Threat: adversarial examples that fool the model.', 1.0),
 ('Layer two, data operations. Threat: poisoned data.', .5),
 ('Layer three, agent frameworks. Threat: a compromised framework component.', .5),
 ('Layer four, deployment and infrastructure. Threat: a tampered container image.', .5),
 ('Layer five, evaluation and observability. Threat: manipulated metrics that hide a problem.', .5),
 ('Layer six, security and compliance. Threat: getting past the security agents themselves.', .5),
 ('Layer seven, the agent ecosystem. Threat: an agent pretending to be a trusted one.', .5),
 ('Then Maestro asks the harder question: how does a weakness in one layer travel to another?', 1.0, 'Then MAESTRO asks the harder question: how does a weakness in one layer travel to another?'),
 ('A compromised library in layer three spreads into everything built on top of it.', .6),
 ('In all: fifty threats in the layers, five that cross between them, and six steps to work through.', .8),
 ('Threat-model layer by layer, then look between the layers.', .9),
],
}
for name, L in F.items():
    out = []
    for i, x in enumerate(L):
        d = {'id': f'v{i+1}', 'text': x[0], 'voice': 'am_michael', 'speed': 0.88, 'pause': x[1]}
        if len(x) > 2: d['sub'] = d['asr'] = x[2]
        out.append(d)
    out[-1]['tail'] = 4.0
    p = f'{H}/{name}/voice/lines.json'; os.makedirs(os.path.dirname(p), exist_ok=True)
    s = json.dumps(out, indent=1)
    if not os.path.exists(p) or open(p).read() != s: open(p, 'w').write(s); print('wrote', p)
