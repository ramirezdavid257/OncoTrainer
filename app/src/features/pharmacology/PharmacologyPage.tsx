import React, { useEffect, useMemo, useState } from 'react';
import {
  AppShell,
  Button,
  EmptyState,
  FilterChip,
  ScreenHeader,
  SearchField,
  Sheet,
  Skeleton,
  StatusChip,
  TierBadge,
} from '../../design-system';
import { useTabNavigation } from '../navigation/useTabNavigation';
import { t } from '../../i18n';
import {
  pharmacologyService,
  type DrugDetailItem,
  type PharmacologyCatalog,
  type ToxicityItem,
} from './services/pharmacologyService';
import { MoaDiagram } from './components/MoaDiagram';
import styles from './PharmacologyPage.module.css';

type PharmaTab = 'drugs' | 'toxicities';

export default function PharmacologyPage(): React.ReactElement {
  const { handleTabChange } = useTabNavigation();
  const [catalog, setCatalog] = useState<PharmacologyCatalog | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeSubTab, setActiveSubTab] = useState<PharmaTab>('drugs');
  const [query, setQuery] = useState<string>('');
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeDrug, setActiveDrug] = useState<DrugDetailItem | null>(null);
  const [activeToxicity, setActiveToxicity] = useState<ToxicityItem | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    void pharmacologyService
      .getCatalog()
      .then((res) => {
        if (active) {
          setCatalog(res);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setCatalog({ families: [], drugs: [], toxicities: [] });
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredDrugs = useMemo(() => {
    if (!catalog) return [];
    const normalized = query.trim().toLowerCase();
    return catalog.drugs.filter((drug) => {
      if (selectedFamilyId !== 'all' && drug.family_id !== selectedFamilyId) {
        return false;
      }
      if (!normalized) return true;
      const haystack = [
        drug.generic_name,
        drug.abbreviation ?? '',
        drug.target ?? '',
        drug.familyName ?? '',
        ...drug.brand_names,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [catalog, query, selectedFamilyId]);

  const toxicityCategories = useMemo(() => {
    if (!catalog) return [];
    return Array.from(new Set(catalog.toxicities.map((tox) => tox.category))).sort();
  }, [catalog]);

  const filteredToxicities = useMemo(() => {
    if (!catalog) return [];
    const normalized = query.trim().toLowerCase();
    return catalog.toxicities.filter((tox) => {
      if (selectedCategory !== 'all' && tox.category !== selectedCategory) {
        return false;
      }
      if (!normalized) return true;
      const haystack = [tox.name, tox.category, tox.ctcae_term ?? '', tox.summary ?? '']
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [catalog, query, selectedCategory]);

  const isCatalogEmpty =
    !loading &&
    (!catalog || (catalog.drugs.length === 0 && catalog.toxicities.length === 0));

  return (
    <AppShell activeTab="farmacos" onTabChange={handleTabChange}>
      <ScreenHeader
        title="Farmacología"
        kicker="Vademécum Oncológico y Toxicidades CTCAE v5.0"
      />

      {loading ? (
        <div className={styles.loadingWrap}>
          <Skeleton variant="card" />
          <Skeleton variant="card" />
        </div>
      ) : isCatalogEmpty ? (
        <div className={styles.emptyWrap}>
          <EmptyState
            icon="flask"
            title={t('emptyStates.farmacosTitle')}
            body={t('emptyStates.farmacosBody')}
          />
        </div>
      ) : (
        <div className={styles.catalogWrap}>
          <div className={styles.segmentBar} role="tablist" aria-label="Secciones de farmacología">
            <button
              type="button"
              role="tab"
              aria-selected={activeSubTab === 'drugs'}
              className={`${styles.segmentBtn} ${
                activeSubTab === 'drugs' ? styles.segmentBtnActive : ''
              }`}
              onClick={() => setActiveSubTab('drugs')}
            >
              <span>Vademécum ({catalog?.drugs.length ?? 0})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeSubTab === 'toxicities'}
              className={`${styles.segmentBtn} ${
                activeSubTab === 'toxicities' ? styles.segmentBtnActive : ''
              }`}
              onClick={() => setActiveSubTab('toxicities')}
            >
              <span>Toxicidades CTCAE ({catalog?.toxicities.length ?? 0})</span>
            </button>
          </div>

          <SearchField
            id="pharma-search"
            placeholder={
              activeSubTab === 'drugs'
                ? 'Buscar por principio activo, sigla, diana o marca...'
                : 'Buscar toxicidad, término CTCAE o órgano...'
            }
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          {activeSubTab === 'drugs' ? (
            <>
              {catalog && catalog.families.length > 0 && (
                <div className={styles.filterRow} role="group" aria-label="Familias farmacológicas">
                  <FilterChip
                    selected={selectedFamilyId === 'all'}
                    onClick={() => setSelectedFamilyId('all')}
                  >
                    Todas
                  </FilterChip>
                  {catalog.families.map((fam) => (
                    <FilterChip
                      key={fam.id}
                      selected={selectedFamilyId === fam.id}
                      onClick={() => setSelectedFamilyId(fam.id)}
                    >
                      {fam.short_label}
                    </FilterChip>
                  ))}
                </div>
              )}

              {filteredDrugs.length === 0 ? (
                <EmptyState
                  icon="search"
                  title="Sin fármacos coincidentes"
                  body="Prueba otro término de búsqueda o limpia el filtro de familia."
                />
              ) : (
                <div className={styles.cardList}>
                  {filteredDrugs.map((drug) => (
                    <button
                      key={drug.id}
                      type="button"
                      className={styles.drugCard}
                      onClick={() => setActiveDrug(drug)}
                    >
                      <div className={styles.drugCardTop}>
                        <div>
                          <h2 className={styles.drugName}>
                            {drug.generic_name}
                            {drug.abbreviation ? ` (${drug.abbreviation})` : ''}
                          </h2>
                          {drug.familyName && (
                            <p className={styles.drugFamily}>{drug.familyName}</p>
                          )}
                        </div>
                        {drug.routes.length > 0 && (
                          <span className={styles.routeTag}>{drug.routes.join(' / ')}</span>
                        )}
                      </div>

                      {drug.target && (
                        <p className={styles.drugMeta}>
                          <strong>Diana:</strong> {drug.target}
                        </p>
                      )}
                      {drug.usual_dosing && (
                        <p className={`${styles.drugMeta} ot-tnum`}>
                          <strong>Posología habitual:</strong> {drug.usual_dosing}
                        </p>
                      )}

                      {drug.tiers.length > 0 && (
                        <div className={styles.tierRow}>
                          {drug.tiers
                            .filter((tier) => tier.available && (tier.tier === 1 || tier.tier === 2 || tier.tier === 3))
                            .map((tier) => (
                              <TierBadge
                                key={tier.tier}
                                tier={tier.tier as 1 | 2 | 3}
                              >
                                Tier {tier.tier}
                              </TierBadge>
                            ))}
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <>
              {toxicityCategories.length > 0 && (
                <div className={styles.filterRow} role="group" aria-label="Categorías de toxicidad">
                  <FilterChip
                    selected={selectedCategory === 'all'}
                    onClick={() => setSelectedCategory('all')}
                  >
                    Todas
                  </FilterChip>
                  {toxicityCategories.map((cat) => (
                    <FilterChip
                      key={cat}
                      selected={selectedCategory === cat}
                      onClick={() => setSelectedCategory(cat)}
                    >
                      {cat}
                    </FilterChip>
                  ))}
                </div>
              )}

              {filteredToxicities.length === 0 ? (
                <EmptyState
                  icon="search"
                  title="Sin toxicidades coincidentes"
                  body="Ajusta la búsqueda o selecciona otra categoría clínica."
                />
              ) : (
                <div className={styles.cardList}>
                  {filteredToxicities.map((tox) => (
                    <button
                      key={tox.id}
                      type="button"
                      className={styles.drugCard}
                      onClick={() => setActiveToxicity(tox)}
                    >
                      <div className={styles.drugCardTop}>
                        <div>
                          <h2 className={styles.drugName}>{tox.name}</h2>
                          <p className={styles.drugFamily}>{tox.category}</p>
                        </div>
                        {tox.ctcae_term && (
                          <span className={styles.routeTag}>{tox.ctcae_term}</span>
                        )}
                      </div>
                      {tox.summary && <p className={styles.drugMeta}>{tox.summary}</p>}
                      <p className={`${styles.gradesCount} ot-tnum`}>
                        {tox.grades.length > 0
                          ? `Manejo graduado CTCAE: G${tox.grades.map((g) => g.grade).join(' · G')}`
                          : 'Ver guía de manejo'}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}

      <Sheet
        isOpen={activeDrug !== null}
        onClose={() => setActiveDrug(null)}
        title={activeDrug ? activeDrug.generic_name : undefined}
      >
        {activeDrug && (
          <div className={styles.sheetBody}>
            <div className={styles.sheetChips}>
              {activeDrug.familyName && <StatusChip status="aprobado">{activeDrug.familyName}</StatusChip>}
              {activeDrug.routes.map((route) => (
                <span key={route} className={styles.routeTag}>
                  {route}
                </span>
              ))}
            </div>

            <MoaDiagram
              template={activeDrug.moa_template}
              drugName={activeDrug.generic_name}
              target={activeDrug.target}
            />

            {activeDrug.mechanism && (
              <section className={styles.detailBlock}>
                <h3 className={styles.detailHeading}>Mecanismo de acción</h3>
                <p className={styles.detailText}>{activeDrug.mechanism}</p>
              </section>
            )}

            {activeDrug.usual_dosing && (
              <section className={styles.detailBlock}>
                <h3 className={styles.detailHeading}>Posología habitual</h3>
                <p className={`${styles.detailText} ot-tnum`}>{activeDrug.usual_dosing}</p>
              </section>
            )}

            {activeDrug.premedication && (
              <section className={styles.detailBlock}>
                <h3 className={styles.detailHeading}>Premedicación</h3>
                <p className={styles.detailText}>{activeDrug.premedication}</p>
              </section>
            )}

            {(activeDrug.renal_adjustment || activeDrug.hepatic_adjustment) && (
              <section className={styles.detailBlock}>
                <h3 className={styles.detailHeading}>Ajuste en disfunción orgánica</h3>
                {activeDrug.renal_adjustment && (
                  <p className={styles.detailText}>
                    <strong>Renal:</strong> {activeDrug.renal_adjustment}
                  </p>
                )}
                {activeDrug.hepatic_adjustment && (
                  <p className={styles.detailText}>
                    <strong>Hepático:</strong> {activeDrug.hepatic_adjustment}
                  </p>
                )}
              </section>
            )}

            {activeDrug.interactions && (
              <section className={styles.detailBlock}>
                <h3 className={styles.detailHeading}>Interacciones relevantes</h3>
                <p className={styles.detailText}>{activeDrug.interactions}</p>
              </section>
            )}

            {activeDrug.monitoring && (
              <section className={styles.detailBlock}>
                <h3 className={styles.detailHeading}>Monitorización</h3>
                <p className={styles.detailText}>{activeDrug.monitoring}</p>
              </section>
            )}

            {activeDrug.adverseEvents.length > 0 && (
              <section className={styles.detailBlock}>
                <h3 className={styles.detailHeading}>Eventos adversos clave</h3>
                <ul className={styles.aeList}>
                  {activeDrug.adverseEvents.map((ae) => (
                    <li
                      key={ae.id}
                      className={`${styles.aeItem} ${ae.must_know ? styles.aeMustKnow : ''}`}
                    >
                      <div className={styles.aeHead}>
                        <span className={styles.aeTitle}>{ae.event}</span>
                        {ae.frequency && (
                          <span className={`${styles.aeFreq} ot-tnum`}>{ae.frequency}</span>
                        )}
                      </div>
                      {ae.management && <p className={styles.detailText}>{ae.management}</p>}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {activeDrug.tiers.length > 0 && (
              <section className={styles.detailBlock}>
                <h3 className={styles.detailHeading}>Disponibilidad por escenario</h3>
                <div className={styles.tierList}>
                  {activeDrug.tiers.map((tier) => (
                    <div key={tier.tier} className={styles.tierItem}>
                      <TierBadge tier={(tier.tier === 1 || tier.tier === 2 ? tier.tier : 3) as 1 | 2 | 3}>
                        Tier {tier.tier} · {tier.available ? 'Disponible' : 'No disponible'}
                      </TierBadge>
                      {tier.notes && <p className={styles.detailText}>{tier.notes}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {activeDrug.pearls && (
              <section className={styles.detailBlock}>
                <h3 className={styles.detailHeading}>Perlas clínicas</h3>
                <p className={styles.detailText}>{activeDrug.pearls}</p>
              </section>
            )}

            <Button variant="secondary" block onClick={() => setActiveDrug(null)}>
              Cerrar ficha
            </Button>
          </div>
        )}
      </Sheet>

      <Sheet
        isOpen={activeToxicity !== null}
        onClose={() => setActiveToxicity(null)}
        title={activeToxicity ? activeToxicity.name : undefined}
      >
        {activeToxicity && (
          <div className={styles.sheetBody}>
            <div className={styles.sheetChips}>
              <StatusChip status="revision">{activeToxicity.category}</StatusChip>
              {activeToxicity.ctcae_term && (
                <span className={styles.routeTag}>{activeToxicity.ctcae_term}</span>
              )}
            </div>

            {activeToxicity.summary && (
              <p className={styles.detailText}>{activeToxicity.summary}</p>
            )}

            {activeToxicity.grades.length > 0 && (
              <div className={styles.aeList}>
                {activeToxicity.grades.map((g) => (
                  <article key={g.grade} className={styles.gradeCard}>
                    <h3 className={`${styles.gradeTitle} ot-tnum`}>Grado {g.grade} (CTCAE v5.0)</h3>
                    <p className={styles.detailText}>
                      <strong>Definición:</strong> {g.definition}
                    </p>
                    <p className={styles.detailText}>
                      <strong>Conducta:</strong> {g.management}
                    </p>
                    {g.rescue && (
                      <p className={styles.detailText}>
                        <strong>Rescate:</strong> {g.rescue}
                      </p>
                    )}
                    {g.resume_rule && (
                      <p className={styles.detailText}>
                        <strong>Reanudación:</strong> {g.resume_rule}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}

            <Button variant="secondary" block onClick={() => setActiveToxicity(null)}>
              Cerrar guía CTCAE
            </Button>
          </div>
        )}
      </Sheet>
    </AppShell>
  );
}
