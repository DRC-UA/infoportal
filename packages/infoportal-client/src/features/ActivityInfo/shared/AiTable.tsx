import type {FC} from 'react'
import {seq} from '@axanc/ts-utils'
import {Badge, Box, Icon, Typography} from '@mui/material'
import {endOfMonth, startOfYear} from 'date-fns'
import Link from 'next/link'

import {KoboIndex, type IKoboMeta} from 'infoportal-common'

import {useAppSettings} from '@/core/context/ConfigContext'
import {useI18n} from '@/core/i18n'
import {useSession} from '@/core/Session/SessionContext'
import {useIpToast} from '@/core/useToast'
import {
  AiPreviewActivity,
  AiPreviewRequest,
  AiSendBtn,
  AiViewAnswers,
} from '@/features/ActivityInfo/shared/ActivityInfoActions'
import {AppFeatureId} from '@/features/appFeatureId'
import {databaseIndex} from '@/features/Database/databaseIndex'
import {IpBtn} from '@/shared/Btn'
import {Datatable} from '@/shared/Datatable/Datatable'
import {DatatableHeadIconByType} from '@/shared/Datatable/DatatableHead'
import {useAsync} from '@/shared/hook/useAsync'
import {PeriodPicker} from '@/shared/PeriodPicker/PeriodPicker'
import {Txt} from '@/shared/Txt'

import {AiMapper} from './AiMapper'
import type {AiTableProps} from './types'

const deduplicateKoboIds = (data: IKoboMeta[]): Array<string> => Array.from(new Set(data.map(({koboId}) => koboId)))

const AiTable: FC<AiTableProps> = ({data, columns, period, setPeriod, showCurrencyRate}) => {
  const {session} = useSession()
  const {
    api,
    conf: {uah2usd, linkToFeature},
  } = useAppSettings()
  const {m} = useI18n()
  const {toastHttpError} = useIpToast()
  const _submit = useAsync((id: string, p: any) => api.activityInfo.submitActivity(p), {requestKey: ([i]) => i})

  return (
    <Datatable
      defaultLimit={100}
      showExportBtn
      data={data}
      header={
        <Box sx={{display: 'flex', alignItems: 'center', flex: 1}}>
          <Box sx={{display: 'flex', alignItems: 'center', gap: 2}}>
            <PeriodPicker
              min={startOfYear('2026')}
              value={[period.start, period.end]}
              onChange={([start, end]) => setPeriod({start, end})}
              fullWidth={false}
              max={endOfMonth(new Date())}
            />
            {showCurrencyRate ? (
              <Typography>
                {m.uah2usd}:&nbsp;
                {
                  <Typography component="span" fontWeight="bold">
                    {uah2usd(AiMapper.getPeriodStr(period))}
                  </Typography>
                }
              </Typography>
            ) : null}
          </Box>
          {session.admin && (
            <IpBtn
              icon="send"
              variant="contained"
              loading={_submit.anyLoading}
              sx={{ml: 'auto'}}
              onClick={() => {
                if (!data) return
                _submit
                  .call('all', [
                    {
                      changes: data
                        .filter(({submit}) => submit)
                        .map(({requestBody: {changes}}) => changes)
                        .flat(),
                    },
                  ])
                  .catch(toastHttpError)
              }}
            >
              {m.submitAll}
            </IpBtn>
          )}
        </Box>
      }
      columns={[
        {
          width: 120,
          id: 'actions',
          noCsvExport: true,
          renderQuick: ({submit, requestBody, activity, recordId, data}) => {
            return (
              session.admin && (
                <>
                  <AiSendBtn
                    loading={_submit.loading[recordId]}
                    disabled={!submit}
                    onClick={() => {
                      _submit.call(recordId, [requestBody]).catch(toastHttpError)
                    }}
                  />
                  <AiPreviewActivity activity={{...activity}} />
                  <Badge
                    variant="dot"
                    color="primary"
                    overlap="circular"
                    badgeContent="!"
                    invisible={!JSON.stringify(requestBody).includes('undefined')}
                  >
                    <AiPreviewRequest request={requestBody} />
                  </Badge>
                  <AiViewAnswers
                    answers={data.map((columns) => {
                      const copy = {...columns}
                      copy.formId = KoboIndex.searchById(copy.formId)?.translation ?? copy.formId
                      delete copy.referencedFormId
                      delete copy.id
                      delete copy.uuid
                      return copy
                    })}
                  />
                </>
              )
            )
          },
        },
        {
          id: 'form',
          head: m.kobo,
          width: 220,
          type: 'select_one',
          options: () => {
            return seq(data)
              .flatMap(({data}) => data)
              .map(({formId}) => formId)
              .distinct((formId) => formId)
              .compact()
              .map((formId) => ({value: formId, label: KoboIndex.searchById(formId)?.translation ?? formId}))
          },
          render: ({data}) => {
            const formId = data[0].formId
            const form = KoboIndex.searchById(formId)

            return {
              value: form?.id,
              // option: form?.id,
              label: (
                <Link
                  target="_blank"
                  href={linkToFeature(AppFeatureId.kobo_database, databaseIndex.siteMap.database.absolute(form?.id))}
                >
                  <Txt link>{form?.translation}</Txt>
                  <Icon fontSize="inherit" color="primary" style={{marginLeft: 2, verticalAlign: 'middle'}}>
                    open_in_new
                  </Icon>
                </Link>
              ),
            }
          },
        },
        {
          id: 'koboId',
          type: 'id',
          head: m.koboId,
          typeIcon: <DatatableHeadIconByType type="id" />,
          className: 'td-id',
          renderQuick: ({data}) => deduplicateKoboIds(data).join(' '),
        },
        {
          id: 'activityInfoId',
          type: 'id',
          head: 'Record ID',
          renderQuick: ({recordId}) => recordId,
        },
        // @ts-expect-error
        ...columns.map(({key, type}) => {
          return {
            head: key,
            id: key,
            type: type,
            renderQuick: ({activity}: any) => activity[key],
          }
        }),
      ]}
    />
  )
}

export {AiTable}
