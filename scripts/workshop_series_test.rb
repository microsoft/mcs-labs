# frozen_string_literal: true

require "minitest/autorun"
require "bundler/setup"
require "jekyll"
require "json"

class WorkshopSeriesTest < Minitest::Test
  ROOT = File.expand_path("..", __dir__)

  def render_workshop(format)
    site = Jekyll::Site.new(Jekyll.configuration("source" => ROOT, "quiet" => true))
    site.data["agendas"] = {
      "fixture" => { "schedule" => [
        { "type" => "session", "title" => "Existing session fixture", "duration" => 30 }
      ] }
    }
    page = {
      "collection" => "workshops", "workshop_format" => format,
      "title" => "Workshop fixture", "event_id" => "fixture", "labs" => []
    }
    content = "<h2 id=\"curriculum\">Curriculum fixture</h2>"
    %w[workshop event].each do |layout|
      source = File.read(File.join(ROOT, "_layouts", "#{layout}.html"))
                   .sub(/\A---\r?\n.*?\r?\n---\r?\n/m, "")
      content = Liquid::Template.parse(source).render!(
        { "page" => page, "site" => site.site_payload["site"], "content" => content },
        registers: { site: site, page: page }
      )
    end
    content
  end

  def test_series_renders_the_curriculum_without_empty_agenda_or_feedback
    html = render_workshop("series")
    assert_equal 1, html.scan('id="curriculum"').size
    refute_includes html, 'class="ws-agenda"'
    refute_includes html, 'class="ws-stats"'
    refute_includes html, "Existing session fixture"
    refute_includes html, 'id="feedback"'
    refute_includes html, ".page__title, .page__meta { display: none; }"
  end

  def test_existing_workshops_keep_the_agenda_layout
    html = render_workshop(nil)
    assert_includes html, 'class="ws-agenda"'
    assert_includes html, 'class="ws-stats"'
    assert_includes html, "Existing session fixture"
    assert_includes html, "30 min"
    refute_includes html, 'id="curriculum"'
  end

  def test_unlisted_parent_modules_stay_out_of_public_catalogues_and_counts
    site = Jekyll::Site.new(Jekyll.configuration("source" => ROOT, "quiet" => true))
    payload = {
      "modules" => [
        { "title" => "Listed fixture", "url" => "/modules/listed-fixture/", "order" => 1,
          "section" => "core_modules", "lab" => false },
        { "title" => "Unlisted fixture", "url" => "/modules/unlisted-fixture/", "order" => 2,
          "section" => "core_modules", "lab" => true, "unlisted" => true }
      ],
      "labs" => [], "events" => [], "workshops" => [], "data" => {}
    }
    rendered = %w[modules/index.md index.md].map do |path|
      source = File.read(File.join(ROOT, path)).sub(/\A---\r?\n.*?\r?\n---\r?\n/m, "")
      Liquid::Template.parse(source).render!(
        { "site" => payload, "page" => {} }, registers: { site: site, page: {} }
      )
    end
    assert_includes rendered[0], "Listed fixture"
    refute_includes rendered[0], "Unlisted fixture"
    assert_match(/<strong>1<\/strong> modules/, rendered[0])
    assert_match(/<strong>0<\/strong> with labs/, rendered[0])
    assert_match(/<strong>1<\/strong><span>Modules<\/span>/, rendered[1])
  end

  def test_persona_cards_and_event_navigation_use_the_same_selected_labs
    site = Jekyll::Site.new(Jekyll.configuration("source" => ROOT, "quiet" => true))
    source = File.read(File.join(ROOT, "_workshops", "cowork.md"))
    front_matter = source.match(/\A---\r?\n(.*?)\r?\n---\r?\n/m)
    page = YAML.safe_load(front_matter[1]).merge("collection" => "workshops", "url" => "/workshops/cowork/")
    labs = page["labs"].map do |entry|
      lab_source = File.read(File.join(ROOT, "_labs", "#{entry["slug"]}.md"))
      data = YAML.safe_load(lab_source.match(/\A---\r?\n(.*?)\r?\n---\r?\n/m)[1])
      data.merge("slug" => entry["slug"], "url" => "/labs/#{entry["slug"]}/")
    end
    payload = {
      "labs" => labs, "events" => [], "workshops" => [page],
      "data" => { "agendas" => {} }
    }
    context = { "page" => page, "site" => payload }
    registers = { site: site, page: page }
    body = Liquid::Template.parse(source.sub(front_matter[0], "")).render!(context, registers: registers)
    html = site.find_converter_instance(Jekyll::Converters::Markdown).convert(body)
    expected_links = page["labs"].map { |entry| "/mcs-labs/labs/#{entry["slug"]}/?event=cowork" }
    assert_equal expected_links, html.scan(/<a class="series-lab-card" href="([^"]+)"/).flatten
    html.scan(/<a class="series-lab-card".*?<\/a>/m).each do |card|
      refute_match(/<h[1-6]\b[^>]*\bid=/, card, "Theme permalinks must not become nested card links")
      label = card[/aria-labelledby="([^"]+)"/, 1]
      assert_match(/<span id="#{Regexp.escape(label)}">[^<]+<\/span>/, card)
    end
    assert_equal 8, html.scan('class="series-icon"').size
    assert_equal 8, html.scan(/<a class="series-(?:persona-link|back-link)"[^>]*data-scroll-ignore/).size,
                 "Native jumps must honor the responsive sticky navigation scroll margins"
    sections = html.scan(/<section class="series-section".*?<\/section>/m)
    assert_equal 4, sections.size
    sections.zip(page["personas"]).each do |section, persona|
      assert_includes section, "id=\"persona-#{persona["id"]}\""
      assert_includes html, "href=\"#persona-#{persona["id"]}\""
      entries = page["labs"].select { |entry| entry["persona"] == persona["id"] }
      assert_equal entries.size, section.scan('class="series-lab-card"').size
      entries.each { |entry| assert_includes section, "/labs/#{entry["slug"]}/?event=cowork" }
    end
    summary, catalogue = html.split('<div class="series-catalogue">', 2)
    assert_includes summary, "personal productivity and team reuse"
    assert_includes summary, "Tell–Show–Tell"
    assert_includes summary, "Planned extensions"
    assert catalogue.rstrip.end_with?("</div>"), "The page must end with the lab catalogue"
    refute_match(/Program roadmap|Choose a learning path|<details/, html)
    refute_match(/vibehub\.microsoft\.com|Adopt AI|Ops &amp; IT|Copilot Platform/, html)
    refute_match(/<style|<script/, html)

    manifest = File.read(File.join(ROOT, "_includes", "event-nav", "manifest.html"))
    rendered_manifest = Liquid::Template.parse(manifest).render!(context, registers: registers)
    script_payload = rendered_manifest[/<script\b[^>]*>(.*?)<\/script>/mi, 1]
    refute_nil script_payload, "Expected event-nav manifest to contain a script payload"
    schedule = JSON.parse(script_payload).find { |event| event["event_id"] == "cowork" }.fetch("schedule")
    assert_equal page["labs"].map { |entry| entry["slug"] }, schedule.map { |row| row["slug"] }
  end
end
