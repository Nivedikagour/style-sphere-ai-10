<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Application architecture
- Keep signup personalization in the authenticated onboarding flow and persist it on the user's profile, so returning users can skip it reliably.
- Implement friend closet access as an email-scoped, read-only sharing record enforced by row-level security; UI routing alone is not a security boundary.
- Store explicit outfit backup snapshots in an owner-scoped cloud table so users can restore saved looks without changing normal outfit sync.
