const jobs = [
  {
    title: "GIS Analyst",
    company: "Audubon Companies Colombia",
    dates: "May 2022 – Present",
    points: [
      "Pipeline integrity analysis and spatial risk assessment for oil and gas assets",
      "Gas dispersion modeling, mapping hazard zones for operations and emergency planning",
      "Liquid spill modeling with Entrust G2 on Azure",
      "Web maps, apps and dashboards in ArcGIS Online; Python scripts to automate geoprocessing",
    ],
  },
  {
    title: "Support Engineer",
    company: "Esri Colombia",
    dates: "November 2019 – May 2022",
    points: [
      "Software licensing for desktop and online services",
      "ArcGIS technical support for software errors",
      "Project guidance: creation, tools and management",
    ],
  },

]

function Experience() {
  return (
    <section>
      <h1>Experience</h1>
      {jobs.map((job) => (
        <article key={job.company}>
          <h2>{job.title}</h2>
          <p>{job.company} ({job.dates})</p>
          <ul>
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  )
}

export default Experience