import { expect, test } from "vitest";
import { wordFrequency } from "../js/utils.js";

test("word frequency in phrase 'Lorem ipsum lorem lorem ipsum ist lor ips' ", () =>
  expect(wordFrequency("Lorem ipsum lorem lorem ipsum ist lor ips")).toEqual([
    '"lorem": 3; ',
    '"ipsum": 2; ',
    '"ist": 1; ',
    '"lor": 1; ',
    '"ips": 1; ',
  ]));

test("word frequency in phrase 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum' ", () =>
  expect(
    wordFrequency(
      "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum"
    )
  ).toEqual([
    '"45": 1; ',
    '"2000": 1; ',
    '"contrary": 1; ',
    '"to": 1; ',
    '"popular": 1; ',
    '"belief": 1; ',
    '"lorem": 2; ',
    '"ipsum": 2; ',
    '"is": 1; ',
    '"not": 1; ',
    '"simply": 1; ',
    '"random": 1; ',
    '"text": 1; ',
    '"it": 2; ',
    '"has": 1; ',
    '"roots": 1; ',
    '"in": 2; ',
    '"a": 3; ',
    '"piece": 1; ',
    '"of": 2; ',
    '"classical": 1; ',
    '"latin": 3; ',
    '"literature": 1; ',
    '"from": 2; ',
    '"bc": 1; ',
    '"making": 1; ',
    '"over": 1; ',
    '"years": 1; ',
    '"old": 1; ',
    '"richard": 1; ',
    '"mcclintock": 1; ',
    '"professor": 1; ',
    '"at": 1; ',
    '"hampden": 1; ',
    '"sydney": 1; ',
    '"college": 1; ',
    '"virginia": 1; ',
    '"looked": 1; ',
    '"up": 1; ',
    '"one": 1; ',
    '"the": 1; ',
    '"more": 1; ',
    '"obscure": 1; ',
    '"words": 1; ',
    '"consectetur": 1; ',
  ]));
