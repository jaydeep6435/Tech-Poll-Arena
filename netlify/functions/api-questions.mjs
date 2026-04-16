import { createClient } from "@supabase/supabase-js";

export default async (req) => {
  const supabaseUrl = Netlify.env.get("SUPABASE_URL");
  const supabaseKey =
    Netlify.env.get("SUPABASE_ANON_KEY") ||
    Netlify.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!supabaseUrl || !supabaseKey) {
    return Response.json(
      { error: "Supabase configuration missing" },
      { status: 500 }
    );
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  const { data, error } = await supabase
    .from("polls_questions")
    .select("id, ques_txt, publ_time")
    .order("publ_time", { ascending: false });

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json(data);
};

export const config = {
  path: "/api/questions",
};
