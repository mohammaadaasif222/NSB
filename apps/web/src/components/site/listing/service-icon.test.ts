import { describe, expect, it } from "vitest";
import { Building, Car, Check, CirclePlus, Gem, Hand, Mail, MapPin, PartyPopper, Snowflake, Sparkles, Truck, Users, Utensils, Video, Wifi } from "lucide-react";
import { serviceIcon } from "./service-icon";

describe("serviceIcon", () => {
  it("gives the screenshot's lines a related icon, not a tick", () => {
    expect(serviceIcon("Add-On Event Experiences")).toBe(CirclePlus);
    expect(serviceIcon("Centrally connected location near Gaur City")).toBe(MapPin);
    expect(serviceIcon("Indoor luxury banquet arrangements")).toBe(Building);
    expect(serviceIcon("Wedding and reception event setups")).toBe(PartyPopper);
    expect(serviceIcon("Engagement and pre-wedding functions")).toBe(Gem);
    expect(serviceIcon("Guest-friendly event flow")).toBe(Users);
  });

  it("does not read 'cards' or 'care' as a car", () => {
    expect(serviceIcon("Designer wedding cards")).toBe(Mail);
    expect(serviceIcon("Caricature invites")).toBe(Mail);
    expect(serviceIcon("Valet parking")).toBe(Car);
  });

  it("lets the specific word win over the occasion", () => {
    expect(serviceIcon("Wedding feasts")).toBe(Utensils);
    expect(serviceIcon("Wedding films")).toBe(Video);
    expect(serviceIcon("Mehendi for bride and family")).toBe(Hand);
    expect(serviceIcon("Air-conditioned hall")).toBe(Snowflake);
    expect(serviceIcon("Wi-Fi connectivity")).toBe(Wifi);
    expect(serviceIcon("Home delivery")).toBe(Truck);
  });

  it("falls back to a sparkle, never a tick", () => {
    expect(serviceIcon("Something new")).toBe(Sparkles);
    expect(serviceIcon("Something new")).not.toBe(Check);
  });
});
