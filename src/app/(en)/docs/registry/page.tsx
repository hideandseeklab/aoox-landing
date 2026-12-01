import { PathArrow } from "@/components/arrows"
import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import {
  Callout,
  Code,
  DocLink,
  DocPage,
  H2,
  H3,
  P,
  Pre,
  Step,
  Steps,
  Table,
  Ul,
} from "@/components/docs/prose"

import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  path: "/docs/registry",
  lang: "en",
  title: "Registry",
  description:
    "A local registry for built images, and external registries.",
})

const SUMMARY = [
  { k: "Local registry", v: "Required — where built images live" },
  { k: "External registry", v: "Credentials for other registries" },
  { k: "Maintenance", v: "Per-application retention + nightly cleanup" },
]

const IMAGE_FLOW = [
  { s: "build", d: "the image is built by the Docker daemon" },
  { s: "push", d: <><PathArrow />{"localhost:5000/<project>/<app>:<id>"}</> },
  { s: "run", d: "a container is created from that image" },
  { s: "rollback", d: "the old image is pulled back from the registry" },
]

const NEXT = [
  { title: "Deploy & rollback", description: "Why old tags need to be kept.", href: "/docs/deploy#rollback" },
  { title: "How builds work", description: "How images get their name.", href: "/docs/build#image" },
  { title: "Monitoring", description: "Docker disk usage on the dashboard.", href: "/docs/monitoring#host" },
  { title: "Installation", description: "REGISTRY_PORT & REGISTRY_PUBLIC_HOST in .env.dist.", href: "/docs/installation" },
]

export default function Page() {
  return (
    <DocPage
      href="/docs/registry"
      title="Registry"
      lang="en"
      description="The local registry where built images are stored (a deploy prerequisite), external registries, and disk maintenance."
    >
      <dl className="grid gap-px border border-border bg-border text-xs sm:grid-cols-3 rounded-lg overflow-hidden">
        {SUMMARY.map((item) => (
          <div key={item.k} className="flex flex-col gap-0.5 bg-background px-4 py-3">
            <dt className="text-[0.65rem] tracking-wider text-muted-foreground uppercase">{item.k}</dt>
            <dd className="text-foreground">{item.v}</dd>
          </div>
        ))}
      </dl>

      <H2 id="roles">The registry&apos;s role in a deploy</H2>
      <ol className="grid gap-px border border-border bg-border text-xs sm:grid-cols-4 rounded-lg overflow-hidden">
        {IMAGE_FLOW.map((item, i) => (
          <li key={item.s} className="flex flex-col gap-1 bg-background px-3 py-3">
            <span className="text-[0.6rem] text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
            <span className="font-medium text-foreground">{item.s}</span>
            <span className="text-muted-foreground">{item.d}</span>
          </li>
        ))}
      </ol>
      <P>
        Every deploy pushes an image to the local registry, and a rollback
        pulls it back from there. That&apos;s why the registry must be
        provisioned <strong>before the first deploy</strong> — without it,
        deploys fail with <em>No self-hosted registry</em>. Applications on a{" "}
        <DocLink href="/docs/remote-servers">remote server</DocLink> don&apos;t
        use the registry (the image stays on that server&apos;s daemon).
      </P>

      <H2 id="local">Local registry</H2>
      <Steps>
        <Step title={<>Registry menu<PathArrow />Local registry tab<PathArrow />Provision registry (owner)</>}>
          <P>
            aoox runs <Code>registry:3</Code> as the <Code>aoox-registry</Code>{" "}
            container with htpasswd authentication, data on the{" "}
            <Code>aoox_registry_data</Code> volume, and tag deletion enabled.
            The card shows a <em>Registry ready</em> status, the container,
            and the URL.
          </P>
          <P>
            Before provisioning, pick where images are stored:{" "}
            <strong>Local</strong> (VPS disk, the default) or one of the S3
            destinations already added under{" "}
            <DocLink href="/docs/backup#s3">Instance backup</DocLink>. It
            can&apos;t be changed afterward without removing and
            re-provisioning.
          </P>
        </Step>
        <Step title="Save the credentials">
          <P>
            The <Code>aoox</Code> username and a random password are shown
            when the registry is enabled — click{" "}
            <strong>I&apos;ve saved it</strong> after writing it down.
            Deploying from the dashboard does <strong>not</strong> need it;
            these credentials are for pushing manually from another machine.
            If you lose it, owners and admins can{" "}
            <DocLink href="/docs/registry#password">show it again</DocLink>,
            and owners can reset it without losing any image.
          </P>
        </Step>
      </Steps>
      <Pre title="Manual push from the host">{`docker login localhost:5000 -u aoox
docker tag myimage:latest localhost:5000/tools/myimage:1.0
docker push localhost:5000/tools/myimage:1.0`}</Pre>
      <Table
        head={["Env (.env.dist)", "Default", "Notes"]}
        rows={[
          [<Code key="1">REGISTRY_PORT</Code>, "5000", "The registry's host port."],
          [
            <Code key="3">REGISTRY_PUBLISH_ADDRESS</Code>,
            <>empty (<Code>127.0.0.1</Code>)</>,
            <>
              Which network interface the host port listens on. The default
              keeps the registry reachable <strong>from this server only</strong>;
              set <Code>0.0.0.0</Code> to let other machines push by IP (see
              below).
            </>,
          ],
          [
            <Code key="2">REGISTRY_PUBLIC_HOST</Code>,
            "localhost",
            <>
              The host used by <Code>docker push</Code> when there&apos;s{" "}
              <strong>no</strong> custom domain (see below). <Code>localhost</Code>{" "}
              is exempt from Docker&apos;s insecure-registry rule; any other host
              needs TLS (a reverse proxy) or an{" "}
              <Code>insecure-registries</Code> entry in{" "}
              <Code>daemon.json</Code> on every daemon that pushes to it.
            </>,
          ],
        ]}
      />

      <span id="reach" />
      <H3>Who can reach port 5000</H3>
      <P>
        From 0.1.0-alpha.13 the registry&apos;s host port is bound to{" "}
        <Code>127.0.0.1</Code> by default, so only this server can push to{" "}
        <Code>localhost:5000</Code> (deploys, the host&apos;s own{" "}
        <Code>docker push</Code>, and the panel itself are unaffected: the API
        reaches the registry over the internal <Code>aoox</Code> network).
        Before, the port listened on every interface, which exposed a
        password-protected registry to the internet over plain HTTP. The card
        says <em>this server only</em> next to the address while that is the
        case. To push from another machine, pick one:
      </P>
      <Ul>
        <li>
          <strong>Give it a custom domain</strong> (recommended, below):
          HTTPS through the proxy, nothing else to open.
        </li>
        <li>
          <strong>Expose the port by IP:</strong> set{" "}
          <Code>REGISTRY_PUBLISH_ADDRESS=0.0.0.0</Code> in <Code>.env.dist</Code>,
          restart the stack (<Code>docker compose ... up -d</Code>), then
          recreate the registry container (re-enable it, or apply/remove a
          custom domain). The card then shows the address other machines use
          (<Code>REGISTRY_PUBLIC_HOST</Code> or this server&apos;s public IP).
          It is plain HTTP, so those machines need the address in{" "}
          <Code>insecure-registries</Code>, and password protection is all that
          stands between the registry and the internet — prefer the domain.
        </li>
      </Ul>
      <Callout kind="warn" title="Upgrading an existing install">
        The binding only changes when the registry container is{" "}
        <strong>recreated</strong>. After updating aoox, an existing registry
        keeps listening on every interface until you re-enable it or apply or
        remove its custom domain. Until then the card shows the address as
        reachable from other machines. Re-creating keeps the data and
        credentials. If you push to <Code>IP:5000</Code> from a laptop or CI,
        that stops working afterwards unless you expose the port as above or
        switch to a domain.
      </Callout>

      <H3>Custom domain</H3>
      <P>
        An alternative to manually juggling <Code>REGISTRY_PUBLIC_HOST</Code> and{" "}
        <Code>insecure-registries</Code>: route the registry through the
        built-in reverse proxy (Traefik) with a real Let&apos;s Encrypt
        certificate — <Code>docker push</Code>/<Code>login</Code> trust it out
        of the box, no extra config needed on any daemon, including other
        Swarm nodes.
      </P>
      <Ul>
        <li>Needs the proxy already provisioned (see <DocLink href="/docs/domain">Proxy &amp; domain</DocLink>) with an ACME email set (if the proxy was provisioned before the email existed, applying the domain recreates it once so it can issue certificates).</li>
        <li>In Cloudflare, set the registry record to <strong>DNS only</strong> (grey cloud), not proxied. Proxied mode caps request bodies (100 MB per request on the Free plan), so pushing large image layers fails with <Code>413</Code>, and it hides the certificate issuance from the server. If <Code>aoox registry build</Code> reports that the registry is still served by the proxy&apos;s default certificate, check this, the ACME email and that port 80 is reachable, then apply the domain again.</li>
        <li>
          Fill in the <strong>Custom domain</strong> field on the Local
          registry card (owner/admin), then <strong>Apply</strong> — the
          container is recreated with Traefik labels (router{" "}
          <Code>aoox-registry</Code>), data and credentials are untouched. Or
          from the CLI:
        </li>
      </Ul>
      <Pre>{`aoox registry domain --set registry.example.com`}</Pre>
      <P>
        Once the domain is active, <Code>docker login registry.example.com</Code>{" "}
        (no port — standard HTTPS). The host port stays bound as configured
        above (loopback by default). Remove the domain with{" "}
        <Code>aoox registry domain --clear</Code> or the{" "}
        <strong>Remove domain</strong> button in the dashboard.
      </P>

      <span id="password" />
      <H3>Show or reset the password</H3>
      <Ul>
        <li>
          <strong>Show password</strong> (eye icon on the Local registry card,
          owners and admins) reads the stored password again; it hides itself
          after a minute and each reveal is recorded in the audit log.
        </li>
        <li>
          <strong>Reset password</strong> (owner) generates a new password,
          rewrites the registry&apos;s login file and restarts the container
          briefly. <strong>Images are not touched.</strong> Every client and CI
          job that used the old password has to run{" "}
          <Code>docker login</Code> again. If anything fails midway, the old
          password stays in force.
        </li>
        <li>
          From the CLI: <Code>aoox registry password --show</Code> or{" "}
          <Code>aoox registry password --reset --yes</Code>.
        </li>
      </Ul>

      <H3>Browsing & cleaning up contents</H3>
      <Ul>
        <li>
          The Local registry tab lists repository<PathArrow />tag along with{" "}
          <strong>digest</strong> and <strong>size</strong>. Repository name
          = <Code>{"<project-slug>/<app-slug>"}</Code>.
        </li>
        <li>
          <strong>Deleting</strong> a tag deletes the manifest. Other tags
          pointing at the same digest disappear too — the UI warns about it.
        </li>
        <li>
          <strong>Garbage collect</strong> (owner) reclaims disk space after
          tags are deleted — it runs inside the running registry container;
          there&apos;s a <em>dry run</em> mode to preview what would be removed.
        </li>
        <li>
          <strong>Delete image</strong> (the button on each repository&apos;s
          header row) removes the whole repository, not just one tag: every
          tag and manifest, its folder in storage, then an automatic garbage
          collect — different from deleting tags one at a time, and this is
          what you need when a repository still shows{" "}
          <strong>&ldquo;0 tags&rdquo;</strong> and won&apos;t disappear from
          the list no matter how many times garbage collect runs (garbage
          collect only reclaims unused blobs, never the repository&apos;s own
          folder). Its confirmation dialog shows which applications&apos;
          current image looks like it came from this repository — a rollback
          or a build-free redeploy to that image will fail once it&apos;s gone.
        </li>
        <li>
          Deleting a tag still used by a running container doesn&apos;t stop it,
          but rolling back to that version is no longer possible.
        </li>
        <li>
          <strong>Deleting the registry</strong> (owner) stops the container;
          you&apos;ll be asked about the data volume. Deploys can&apos;t happen again
          until it&apos;s provisioned again.
        </li>
      </Ul>

      <H2 id="maintenance">Disk maintenance</H2>
      <P>
        So old images don&apos;t fill up the disk, aoox has automatic cleanup
        that runs every night at <Code>04:30</Code> (server time zone, UTC unless you
        set <Code>TZ</Code>) and can also be
        triggered manually.
      </P>
      <Table
        head={["What's cleaned", "Rule"]}
        rows={[
          [
            "Old deployments per application",
            <>
              The <strong>Deployment history</strong> field in an
              application&apos;s Settings (default <strong>10</strong>):
              successful deployments beyond this count are pruned, and their
              image is deleted both locally <em>and</em> from the registry.
              The image currently in use is never touched.
            </>,
          ],
          ["Failed/queued deployments", "Rows (log only) older than 30 days are deleted."],
          ["Dangling images & build cache", "Cleaned on the local daemon — application images aren't touched."],
          ["Registry", "Garbage collect runs after pruning."],
        ]}
      />
      <Steps>
        <Step title={<>Docker<PathArrow />disk strip and Details</>}>
          <P>
            The strip at the top of the Docker page (host selected) shows total usage and what can be freed; Details shows image, container, volume, and build cache usage,
            how much can be reclaimed, how many deployments can be pruned,
            and the most recent cleanup report.
          </P>
        </Step>
        <Step title="Clean now (owner)">
          <P>
            Runs the same cycle on demand. The report: deployments pruned,
            images deleted, bytes reclaimed, registry GC status, and any
            errors.
          </P>
        </Step>
      </Steps>
      <Callout>
        Lowering <strong>Deployment history</strong> reduces your rollback
        options. For important applications, keep it ≥ 5; pruning only
        happens on the next cleanup.
      </Callout>

      <H2 id="external">External registry</H2>
      <P>
        <strong>External registry</strong> tab<PathArrow /><strong>Add registry</strong>{" "}
        (owner/admin): register credentials for Docker Hub, GHCR, GitLab,
        etc.
      </P>
      <Table
        head={["Field", "Example"]}
        rows={[
          ["Name", "Company GHCR"],
          ["URL", <Code key="1">ghcr.io</Code>],
          ["Username / Password / token", "A token with read access (and write if needed); stored encrypted"],
          ["Image prefix", <>Optional, e.g. <Code>myorg</Code> <PathArrow />the image is referenced as <Code>{"<url>/<prefix>/<app>"}</Code></>],
        ]}
      />
      <Callout kind="warn" title="Not used by the pipeline yet">
        Right now the deploy pipeline always pushes to the local registry;
        an external registry can only be registered and connection-tested
        so far. Support for deploying from an image in an external registry
        is in progress.
      </Callout>

      <H2 id="pitfalls">Common pitfalls</H2>
      <Table
        head={["Symptom", "Cause & fix"]}
        rows={[
          ["Deploy fails: No self-hosted registry", "Provision the local registry first."],
          ["docker push to IP:5000: connection refused", <>The registry port listens on <Code>127.0.0.1</Code> by default. Use a <DocLink href="/docs/registry#reach">custom domain</DocLink>, or set <Code>REGISTRY_PUBLISH_ADDRESS=0.0.0.0</Code> and recreate the registry container.</>],
          ["docker push to the domain: x509: certificate is valid for …traefik.default, not <domain>", <>Traefik is serving its built-in certificate because the running proxy has no Let&apos;s Encrypt resolver (it was provisioned before the ACME email was set). Make sure the email is set, then apply the domain again: aoox recreates the proxy once with the email (routed apps are down for a few seconds) and the certificate is issued on the first request.</>],
          ["Manual push: http: server gave HTTP response to HTTPS client", <><Code>REGISTRY_PUBLIC_HOST</Code> isn&apos;t localhost, without TLS. Add it to <Code>insecure-registries</Code>, or set up a TLS reverse proxy.</>],
          ["Disk still full after deleting tags", <>Run Garbage collect, or Clean now in the disk strip at the top of the Docker page.</>],
          ["A “0 tags” repository won’t disappear even after Garbage collect", "Garbage collect never deletes the repository itself, only unused blobs. Use the Delete image button on that repository's header row."],
          ["Rollback fails: image not found", "The tag was already pruned by retention or deleted manually. Redeploy that commit."],
          ["Registry card: Docker unreachable", <><Code>DOCKER_GID</Code> is wrong or the socket isn&apos;t mounted — see <DocLink href="/docs/troubleshooting">Troubleshooting</DocLink>.</>],
        ]}
      />

      <H2 id="next-steps">Next steps</H2>
      <div className="grid gap-px border border-border bg-border sm:grid-cols-2 rounded-lg overflow-hidden">
        {NEXT.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-start justify-between gap-3 bg-background p-4 transition-colors hover:bg-muted/60"
          >
            <span className="flex flex-col gap-0.5">
              <span className="text-sm font-medium">{item.title}</span>
              <span className="text-xs text-muted-foreground">{item.description}</span>
            </span>
            <ArrowRight className="mt-1 size-3 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
          </Link>
        ))}
      </div>
    </DocPage>
  )
}
