---
description: How to play Hazeltails with a friend, on the same network or over the internet.
---

# Multiplayer

Two players can go through the levels together, each on their own computer. Player 1 wears the red bandana and player 2 the blue one.

![Two Hazels, one with a red bandana and one with a blue bandana, facing a Shooter at dusk](/img/screenshots/multiplayer.png)

## Play together

1. One player, the **host**, chooses Multiplayer and then Create room. The room code is at the top of the screen.
2. The host sends the code to the other player, who chooses Multiplayer, Join room and types it.
3. In the room, each player chooses a weapon with left / right. The host also chooses the level, and starts the game.

This is all you need when both computers are on the **same network**. If the firewall or macOS asks, allow Hazeltails to use the network.

## Play over the internet

When you are **not on the same network**, the host has to open a port and put their public address in the room code. The other player only has to type the code.

1. In the settings of the router, forward **TCP port 5555** to the host's computer. This is usually called port forwarding. Also allow the port in the computer's firewall.
2. Find the host's public IPv4 address. The router shows it, and so do the "what is my IP" websites.
3. Close the game and open it from a terminal with that address in `HAZELTAILS_HOST_IP`. Replace `203.0.113.10` with yours:

   **Windows (PowerShell)**

   ```powershell
   $env:HAZELTAILS_HOST_IP = "203.0.113.10"
   & "$env:LOCALAPPDATA\Programs\Hazeltails\Hazeltails.exe"
   ```

   **Linux**, in the folder of the AppImage

   ```bash
   HAZELTAILS_HOST_IP=203.0.113.10 ./Hazeltails-x86_64.AppImage
   ```

   **macOS**

   ```bash
   HAZELTAILS_HOST_IP=203.0.113.10 /Applications/Hazeltails.app/Contents/MacOS/Hazeltails
   ```

4. Create the room and send the code.

Without step 3, the code has the host's address inside their own network, which the other player can't reach from outside.

:::warning

The room code contains the host's address, so only share it with people you trust. Remove the port forwarding when you stop playing.

:::

## If you can't reach the host

- Check that the host still has the room open and that the code is right.
- Check that the port is forwarded to the right computer. Its address inside the network can change when it restarts.
- Compare the public address with the one the router shows. If they are different, the internet provider may share one address between several customers (CGNAT), and port forwarding does not work. Ask the provider for a public IPv4 address.
