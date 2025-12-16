import axios from "axios";
import { Funder } from "@/types/funder";

const API_URL = "https://api.mocki.io/v2/91kimvcg/grants";

export const fetchFunders = async ({
  signal,
}: {
  signal?: AbortSignal;
}): Promise<Funder[]> => {
  const { data } = await axios.get<Funder[]>(API_URL, {
    signal,
  });
  return data;
};
