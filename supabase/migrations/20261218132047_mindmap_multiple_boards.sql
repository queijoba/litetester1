-- Keep the original board intact for existing campaigns and clients.
alter table public.campaign_dm_mindmaps
  add column main_title text not null default 'Mapa principal'
    constraint mindmap_main_title_length check (char_length(btrim(main_title)) between 1 and 80),
  add column boards jsonb not null default '[]'::jsonb
    constraint mindmap_extra_boards_limit check (
      case when jsonb_typeof(boards) = 'array' then
        jsonb_array_length(boards) <= 11
        and octet_length(boards::text) <= 2800000
        and not jsonb_path_exists(boards, '$[*] ? (@.type() != "object" || !exists(@.id) || @.id.type() != "string" || !exists(@.title) || @.title.type() != "string" || !exists(@.nodes) || @.nodes.type() != "array" || @.nodes.size() > 200 || !exists(@.links) || @.links.type() != "array" || @.links.size() > 400)')
      else false end
    );
