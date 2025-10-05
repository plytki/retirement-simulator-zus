import { sql } from "drizzle-orm";
import {
  pgTable,
  text,
  varchar,
  integer,
  boolean,
  real,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const quizResults = pgTable("quiz_results", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  kodPocztowy: text("kod_pocztowy"),
  oczekiwanaEmerytura: integer("oczekiwana_emerytura").notNull(),
  plec: text("plec").notNull(),
  wiek: integer("wiek").notNull(),
  formaZatrudnienia: text("forma_zatrudnienia").notNull(),
  wynagrodzenie: integer("wynagrodzenie").notNull(),
  wiekRozpoczeciaPracy: integer("wiek_rozpoczecia_pracy").notNull(),
  wiekZakonczeniaPracy: integer("wiek_zakonczenia_pracy").notNull(),
  czyUwzgledniacL4: boolean("czy_uwzgledniac_l4").notNull().default(false),
  czyOszczedzaWPPK: boolean("czy_oszczedza_w_ppk").notNull().default(false),
  prywatnaKwotaMiesieczna: integer("prywatna_kwota_miesieczna").default(0),
  prywatnaStopaZwrotu: real("prywatna_stopa_zwrotu").default(0),
});

export const insertQuizResultSchema = createInsertSchema(quizResults).omit({
  id: true,
});

export type InsertQuizResult = z.infer<typeof insertQuizResultSchema>;
export type QuizResult = typeof quizResults.$inferSelect;
export type QuizState = {
  oczekiwanaEmerytura: number | null;
  wojewodztwo: string | null;
  plec: "K" | "M" | null;
  wiek: number | null;
  formaZatrudnienia: "UoP" | "Zlecenie" | "B2B" | "Inne" | null;
  podstawaSkladek: number | null;
  salaryMode: "brutto" | "netto";
  enteredNetto: number | null;
  wiekRozpoczeciaPracy: number | null;
  wiekZakonczeniaPracy: number | null;
  pracowalPrzed1999: boolean;
  czyUwzgledniacL4: boolean;
  liczbaDzieci: number;
  czyOszczedzaWPPK: boolean;
  prywatnaKwotaMiesieczna: number;
  prywatnaStopaZwrotu: number;
};

export type CalculationResult = {
  emeryturaZUS: number;
  emeryturaZUSNominalna: number;
  emeryturaZPPK: number;
  emeryturaZPPKNominalna: number;
  emeryturaZInwestycji: number;
  lacznaEmerytura: number;
  kapitałZUS: number;
  kapitałPPK: number;
  kapitałInwestycyjny: number;
};
