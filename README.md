# Context

This is the NPM package used during the BYOD Adversary Simulation assessment, in order to demonstrate the impact of allowing unprotected MacOS devices in corporate space.

# Scenario

For this scenario, we are showing a possible Supply-Chain compromise, when the victim installs a malicious NPM package that contains a preinstall script that executes a Reverse Shell for the attacker that created the package. This should bypass macOS Gatekeeper because the terminal execution is user-initiated and trusted.